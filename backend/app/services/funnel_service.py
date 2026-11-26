import pandas as pd
from typing import Dict, Any, List

FUNNEL_STAGES = [
    {"stage": 1, "name": "Website Entry", "urls": ["/"]},
    {"stage": 2, "name": "Product View", "urls": ["/products", "/products/details"]},
    {"stage": 3, "name": "Add to Cart", "urls": ["/cart"]},
    {"stage": 4, "name": "Checkout", "urls": ["/checkout"]},
    {"stage": 5, "name": "Purchase", "urls": ["/purchase-confirmation"]},
]

def compute_conversion_funnel(df: pd.DataFrame) -> Dict[str, Any]:
    if df.empty:
        return {
            "stages": [],
            "overall_conversion_rate": 0.0,
            "bottleneck": None,
            "device_funnels": {},
            "source_funnels": {},
            "daily_trend": []
        }

    # Order df by session and timestamp
    df_sorted = df.sort_values(["session_id", "timestamp_parsed"]).copy()
    
    # Map session to list of pages visited
    session_paths = (
        df_sorted.groupby("session_id")
        .agg(
            pages=("page_url", list),
            device=("device_type", "first"),
            source=("traffic_source", "first"),
            date=("date", "first")
        )
        .reset_index()
    )

    def evaluate_stages(sessions_df: pd.DataFrame) -> List[Dict[str, Any]]:
        counts = [0] * len(FUNNEL_STAGES)
        
        for _, row in sessions_df.iterrows():
            pages = row["pages"]
            curr_stage = 0
            
            # Check sequential occurrence of stages
            for page in pages:
                if curr_stage < len(FUNNEL_STAGES) and page in FUNNEL_STAGES[curr_stage]["urls"]:
                    curr_stage += 1
            
            for s in range(curr_stage):
                counts[s] += 1
                
        base_count = max(counts[0], 1)
        stages_data = []
        for i, stage_cfg in enumerate(FUNNEL_STAGES):
            stage_count = counts[i]
            prev_count = counts[i-1] if i > 0 else stage_count
            conversion_from_base = round((stage_count / base_count) * 100, 2)
            conversion_from_prev = round((stage_count / max(prev_count, 1)) * 100, 2)
            drop_off_count = prev_count - stage_count if i > 0 else 0
            drop_off_pct = round((drop_off_count / max(prev_count, 1)) * 100, 2) if i > 0 else 0.0
            
            stages_data.append({
                "stage": stage_cfg["stage"],
                "name": stage_cfg["name"],
                "sessions": stage_count,
                "conversion_from_base_pct": conversion_from_base,
                "step_conversion_pct": conversion_from_prev,
                "drop_off_sessions": drop_off_count,
                "drop_off_pct": drop_off_pct
            })
        return stages_data

    main_stages = evaluate_stages(session_paths)
    
    # Bottleneck detection: stage with highest drop_off_pct
    bottleneck_stage = None
    max_drop = -1
    for s in main_stages[1:]:
        if s["drop_off_pct"] > max_drop:
            max_drop = s["drop_off_pct"]
            bottleneck_stage = s["name"]

    overall_conversion_rate = main_stages[-1]["conversion_from_base_pct"] if main_stages else 0.0

    # Device Funnels
    device_funnels = {}
    for device, group in session_paths.groupby("device"):
        stages = evaluate_stages(group)
        device_funnels[device] = {
            "stages": stages,
            "conversion_rate": stages[-1]["conversion_from_base_pct"] if stages else 0.0
        }

    # Source Funnels
    source_funnels = {}
    for source, group in session_paths.groupby("source"):
        stages = evaluate_stages(group)
        source_funnels[source] = {
            "stages": stages,
            "conversion_rate": stages[-1]["conversion_from_base_pct"] if stages else 0.0
        }

    # Daily Conversion Trend
    daily_trend = []
    for date_val, group in session_paths.groupby("date"):
        stages = evaluate_stages(group)
        daily_trend.append({
            "date": date_val,
            "total_sessions": len(group),
            "purchases": stages[-1]["sessions"] if stages else 0,
            "conversion_rate": stages[-1]["conversion_from_base_pct"] if stages else 0.0
        })
    daily_trend.sort(key=lambda x: x["date"])

    return {
        "stages": main_stages,
        "overall_conversion_rate": overall_conversion_rate,
        "bottleneck": {
            "stage": bottleneck_stage,
            "drop_off_pct": max_drop
        },
        "device_funnels": device_funnels,
        "source_funnels": source_funnels,
        "daily_trend": daily_trend
    }
