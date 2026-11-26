import shutil
from pathlib import Path
from typing import Optional, Dict, Any
from fastapi import APIRouter, Query, UploadFile, File, HTTPException, Response
from fastapi.responses import StreamingResponse, FileResponse
import io
import pandas as pd

from ..services.dataset_loader import dataset_manager
from ..services.analytics_service import (
    apply_filters,
    compute_overview,
    compute_traffic_analysis,
    compute_user_behavior,
    compute_traffic_sources,
    compute_devices_analytics,
    compute_geography_analytics,
    compute_heatmap_analytics,
    compute_page_performance,
    compute_smart_insights
)
from ..services.journey_service import compute_user_journeys
from ..services.funnel_service import compute_conversion_funnel
from ..services.report_service import generate_report_content, export_report_csv
from ..config import UPLOAD_DIR

router = APIRouter(prefix="/api", tags=["Analytics"])

def get_filtered_df(
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    device_type: Optional[str] = None,
    traffic_source: Optional[str] = None,
    country: Optional[str] = None
) -> pd.DataFrame:
    df = dataset_manager.get_data()
    return apply_filters(
        df,
        start_date=start_date,
        end_date=end_date,
        device_type=device_type,
        traffic_source=traffic_source,
        country=country
    )

@router.get("/health")
def health_check():
    df = dataset_manager.get_data()
    return {
        "status": "healthy",
        "platform": "TrafficIQ",
        "version": "2.4.0",
        "active_dataset": dataset_manager.active_dataset_name,
        "total_records": len(df),
        "total_sessions": int(df["session_id"].nunique()) if "session_id" in df.columns else 0
    }

@router.get("/overview")
def get_overview(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_overview(df)

@router.get("/traffic")
def get_traffic(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_traffic_analysis(df)

@router.get("/behavior")
def get_behavior(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_user_behavior(df)

@router.get("/journeys")
def get_journeys(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_user_journeys(df)

@router.get("/funnel")
def get_funnel(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_conversion_funnel(df)

@router.get("/sources")
def get_sources(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_traffic_sources(df)

@router.get("/devices")
def get_devices(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_devices_analytics(df)

@router.get("/geography")
def get_geography(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_geography_analytics(df)

@router.get("/heatmap")
def get_heatmap(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_heatmap_analytics(df)

@router.get("/pages")
def get_pages(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_page_performance(df)

@router.get("/insights")
def get_insights(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    device_type: Optional[str] = Query(None),
    traffic_source: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
):
    df = get_filtered_df(start_date, end_date, device_type, traffic_source, country)
    return compute_smart_insights(df)

@router.post("/datasets/upload")
async def upload_dataset(file: UploadFile = File(...)):
    filename = file.filename or "uploaded_dataset.csv"
    ext = filename.split(".")[-1].lower()
    if ext not in ["csv", "xlsx", "xls", "json"]:
        raise HTTPException(status_code=400, detail="Invalid file type. Supported: CSV, Excel (.xlsx, .xls), JSON")

    dest_path = UPLOAD_DIR / filename
    with open(dest_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        if ext in ["xlsx", "xls"]:
            df = pd.read_excel(dest_path)
            csv_path = dest_path.with_suffix(".csv")
            df.to_csv(csv_path, index=False)
            dest_path = csv_path
            filename = csv_path.name
        elif ext == "json":
            df = pd.read_json(dest_path)
            csv_path = dest_path.with_suffix(".csv")
            df.to_csv(csv_path, index=False)
            dest_path = csv_path
            filename = csv_path.name
        
        # Switch dataset
        dataset_manager.set_dataset(dest_path, filename)
        quality = dataset_manager.get_quality_report()
        return {
            "message": "Dataset successfully uploaded and activated.",
            "filename": filename,
            "quality": quality
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process uploaded dataset: {str(e)}")

@router.get("/datasets/sample")
def reset_sample_dataset():
    dataset_manager.reset_to_sample()
    return {
        "message": "Dataset reset to standard sample synthetic dataset.",
        "active_dataset": dataset_manager.active_dataset_name
    }

@router.get("/datasets/preview")
def preview_dataset(limit: int = 50):
    df = dataset_manager.get_data()
    clean_preview = df.head(limit).fillna("").to_dict(orient="records")
    return {
        "total_records": len(df),
        "columns": list(df.columns),
        "rows": clean_preview
    }

@router.get("/datasets/quality")
def dataset_quality():
    return dataset_manager.get_quality_report()

@router.get("/datasets/download")
def download_dataset():
    df = dataset_manager.get_data()
    stream = io.StringIO()
    df.to_csv(stream, index=False)
    response = StreamingResponse(iter([stream.getvalue()]), media_type="text/csv")
    response.headers["Content-Disposition"] = f"attachment; filename={dataset_manager.active_dataset_name}"
    return response

@router.post("/reports/generate")
def generate_report(
    report_type: str = Query("executive"),
    format: str = Query("json")
):
    df = dataset_manager.get_data()
    if format == "csv":
        csv_text = export_report_csv(df)
        response = StreamingResponse(iter([csv_text]), media_type="text/csv")
        response.headers["Content-Disposition"] = f"attachment; filename=trafficiq_report_{report_type}.csv"
        return response
    
    report_data = generate_report_content(report_type, df)
    return report_data
