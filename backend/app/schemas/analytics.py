from typing import List, Dict, Any, Optional
from pydantic import BaseModel

class FilterParams(BaseModel):
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    device_type: Optional[str] = None
    traffic_source: Optional[str] = None
    country: Optional[str] = None

class KPICard(BaseModel):
    title: str
    value: Any
    previous_value: Optional[Any] = None
    change_pct: float
    trend: str # 'up', 'down', 'neutral'
    sparkline: List[float] = []
    unit: str = ""

class OverviewResponse(BaseModel):
    kpis: Dict[str, KPICard]
    traffic_trend: List[Dict[str, Any]]
    traffic_sources: List[Dict[str, Any]]
    top_pages: List[Dict[str, Any]]
    new_vs_returning: List[Dict[str, Any]]
    device_distribution: List[Dict[str, Any]]
    conversion_trend: List[Dict[str, Any]]
    recent_activity: List[Dict[str, Any]]

class QualityResponse(BaseModel):
    score: int
    total_records: int
    total_sessions: int
    total_users: int
    columns_count: int
    missing_values_by_column: Dict[str, int]
    column_types: Dict[str, str]
    issues: List[str]
    completeness_pct: float
