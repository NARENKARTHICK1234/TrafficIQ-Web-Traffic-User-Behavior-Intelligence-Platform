import os
import threading
from pathlib import Path
from typing import Optional, Dict, Any
import pandas as pd
import numpy as np
from ..config import DEFAULT_DATASET

class DatasetManager:
    _instance = None
    _lock = threading.Lock()

    def __init__(self):
        self.active_dataset_path: Path = DEFAULT_DATASET
        self.active_dataset_name: str = "website_traffic_10000.csv"
        self._df: Optional[pd.DataFrame] = None
        self._load_dataset()

    @classmethod
    def get_instance(cls):
        with cls._lock:
            if cls._instance is None:
                cls._instance = cls()
            return cls._instance

    def _load_dataset(self):
        if not self.active_dataset_path.exists():
            raise FileNotFoundError(f"Dataset file not found at {self.active_dataset_path}")
        
        df = pd.read_csv(self.active_dataset_path)
        # Parse timestamp safely
        if "timestamp" in df.columns:
            df["timestamp_parsed"] = pd.to_datetime(df["timestamp"], errors="coerce")
            df["date"] = df["timestamp_parsed"].dt.strftime("%Y-%m-%d")
            df["hour"] = df["timestamp_parsed"].dt.hour
            df["day_name"] = df["timestamp_parsed"].dt.day_name()
            df["day_of_week"] = df["timestamp_parsed"].dt.day_of_week
        else:
            df["timestamp_parsed"] = pd.Timestamp.now()
            df["date"] = df["timestamp_parsed"].dt.strftime("%Y-%m-%d")
            df["hour"] = 12
            df["day_name"] = "Monday"
            df["day_of_week"] = 0

        # Fill NaNs for string columns to avoid serialization glitches
        str_cols = ["previous_page", "referrer", "campaign", "browser", "operating_system", "traffic_source", "device_type", "country", "city"]
        for col in str_cols:
            if col in df.columns:
                df[col] = df[col].fillna("Unknown")

        if "is_conversion" in df.columns:
            df["is_conversion"] = df["is_conversion"].astype(bool)
        if "is_exit_page" in df.columns:
            df["is_exit_page"] = df["is_exit_page"].astype(bool)
        if "is_new_visitor" in df.columns:
            df["is_new_visitor"] = df["is_new_visitor"].astype(bool)

        self._df = df

    def get_data(self) -> pd.DataFrame:
        with self._lock:
            if self._df is None:
                self._load_dataset()
            return self._df.copy()

    def set_dataset(self, file_path: Path, filename: str):
        with self._lock:
            self.active_dataset_path = file_path
            self.active_dataset_name = filename
            self._load_dataset()

    def reset_to_sample(self):
        with self._lock:
            self.active_dataset_path = DEFAULT_DATASET
            self.active_dataset_name = "website_traffic_10000.csv"
            self._load_dataset()

    def get_quality_report(self) -> Dict[str, Any]:
        df = self.get_data()
        total_cells = df.shape[0] * df.shape[1]
        missing_count = int(df.isna().sum().sum())
        completeness = round(((total_cells - missing_count) / max(total_cells, 1)) * 100, 2)
        
        # Calculate quality score (out of 100)
        # Deduct for missing values, duplicate event_ids, invalid timestamps
        score = 100
        issues = []
        
        if missing_count > 0:
            pct_missing = (missing_count / total_cells) * 100
            score -= min(15, int(pct_missing * 3))
            issues.append(f"{missing_count} total missing cell values detected ({pct_missing:.2f}%)")
            
        if "event_id" in df.columns and df["event_id"].duplicated().any():
            dups = int(df["event_id"].duplicated().sum())
            score -= min(20, dups)
            issues.append(f"{dups} duplicate event IDs found")
            
        if "timestamp_parsed" in df.columns:
            invalid_dates = int(df["timestamp_parsed"].isna().sum())
            if invalid_dates > 0:
                score -= min(20, invalid_dates)
                issues.append(f"{invalid_dates} records contain unparseable timestamps")

        required_cols = ["user_id", "session_id", "timestamp", "page_url", "traffic_source", "device_type"]
        missing_required = [c for c in required_cols if c not in df.columns]
        if missing_required:
            score -= (len(missing_required) * 10)
            issues.append(f"Missing core analytics columns: {', '.join(missing_required)}")

        score = max(10, min(100, score))
        
        missing_by_col = {col: int(df[col].isna().sum()) for col in df.columns}
        col_types = {col: str(df[col].dtype) for col in df.columns}
        
        return {
            "score": score,
            "total_records": len(df),
            "total_sessions": int(df["session_id"].nunique()) if "session_id" in df.columns else 0,
            "total_users": int(df["user_id"].nunique()) if "user_id" in df.columns else 0,
            "columns_count": len(df.columns),
            "missing_values_by_column": missing_by_col,
            "column_types": col_types,
            "issues": issues if issues else ["No schema defects detected. Dataset is fully consistent."],
            "completeness_pct": completeness,
            "active_dataset": self.active_dataset_name
        }

dataset_manager = DatasetManager.get_instance()
