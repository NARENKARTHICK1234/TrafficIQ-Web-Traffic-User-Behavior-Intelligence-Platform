import io
import csv
from datetime import datetime
from typing import Dict, Any
import pandas as pd

def generate_report_content(report_type: str, df: pd.DataFrame) -> Dict[str, Any]:
    generated_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    total_records = len(df)
    unique_users = int(df["user_id"].nunique()) if "user_id" in df.columns else 0
    total_sessions = int(df["session_id"].nunique()) if "session_id" in df.columns else 0
    conversions = int(df["is_conversion"].sum()) if "is_conversion" in df.columns else 0
    conv_rate = round((conversions / max(total_sessions, 1)) * 100, 2)

    sections = []
    
    if report_type in ["executive", "all"]:
        sections.append({
            "title": "Executive Summary",
            "summary": f"During this analytics interval, TrafficIQ captured {total_records:,} events across {total_sessions:,} distinct user sessions and {unique_users:,} unique visitors, resulting in {conversions:,} conversions ({conv_rate}% conversion rate).",
            "kpis": [
                {"label": "Total Visitors", "value": f"{unique_users:,}"},
                {"label": "Total Sessions", "value": f"{total_sessions:,}"},
                {"label": "Total Pageviews", "value": f"{total_records:,}"},
                {"label": "Conversions", "value": f"{conversions:,}"},
                {"label": "Conversion Rate", "value": f"{conv_rate}%"}
            ]
        })

    if report_type in ["traffic", "all"]:
        top_src = df["traffic_source"].value_counts().head(5).to_dict()
        sections.append({
            "title": "Traffic Acquisition Channels",
            "summary": "Acquisition breakdown by primary traffic source channels:",
            "table": [{"Channel": k, "Volume": f"{v:,}", "Share": f"{(v/total_records*100):.1f}%"} for k, v in top_src.items()]
        })

    if report_type in ["devices", "all"]:
        top_dev = df["device_type"].value_counts().to_dict()
        sections.append({
            "title": "Device & Hardware Breakdown",
            "summary": "Distribution of visitor traffic categorized by hardware form-factor:",
            "table": [{"Device Type": k, "Volume": f"{v:,}", "Share": f"{(v/total_records*100):.1f}%"} for k, v in top_dev.items()]
        })

    if report_type in ["pages", "all"]:
        top_pages = df["page_url"].value_counts().head(5).to_dict()
        sections.append({
            "title": "Top Performing Pages",
            "summary": "Top visited pages across all recorded browsing sessions:",
            "table": [{"Page URL": k, "Views": f"{v:,}", "Share": f"{(v/total_records*100):.1f}%"} for k, v in top_pages.items()]
        })

    return {
        "report_id": f"REP-{datetime.now().strftime('%Y%m%d%H%M%S')}",
        "report_type": report_type,
        "title": f"TrafficIQ Intelligence Report - {report_type.replace('_', ' ').title()}",
        "generated_at": generated_at,
        "total_records": total_records,
        "sections": sections
    }

def export_report_csv(df: pd.DataFrame) -> str:
    output = io.StringIO()
    # Summarize by page and traffic source
    summary = (
        df.groupby(["page_url", "traffic_source", "device_type"])
        .agg(
            views=("event_id", "count"),
            visitors=("user_id", "nunique"),
            conversions=("is_conversion", "sum"),
            avg_time=("time_on_page_seconds", "mean")
        )
        .reset_index()
    )
    summary.to_csv(output, index=False)
    return output.getvalue()
