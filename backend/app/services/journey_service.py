import pandas as pd
from typing import Dict, Any, List

def compute_user_journeys(df: pd.DataFrame) -> Dict[str, Any]:
    """
    Computes true user journey flows from ordered session events.
    Builds Sankey graph (nodes & links), entry/exit distribution,
    navigation paths, and drop-off analysis.
    """
    if df.empty:
        return {
            "nodes": [],
            "links": [],
            "top_paths": [],
            "entry_pages": [],
            "exit_pages": [],
            "journey_lengths": [],
            "drop_off_pages": [],
            "sample_sessions": []
        }

    # Ensure chronologically sorted within each session
    df_sorted = df.sort_values(["session_id", "timestamp_parsed"]).copy()
    
    # 1. Group events by session to extract page paths
    session_paths = (
        df_sorted.groupby("session_id")["page_url"]
        .apply(list)
        .reset_index(name="path")
    )
    
    # 2. Transition frequencies for Sankey diagram
    # Limit Sankey to first 4 steps (Step 1 -> Step 2 -> Step 3 -> Step 4 -> Exit) to keep visualization crisp
    stage_transitions = {}
    node_set = set()
    
    for _, row in session_paths.iterrows():
        path = row["path"]
        for step in range(min(len(path) - 1, 4)):
            src = f"S{step+1}: {path[step]}"
            dst = f"S{step+2}: {path[step+1]}"
            node_set.add(src)
            node_set.add(dst)
            key = (src, dst)
            stage_transitions[key] = stage_transitions.get(key, 0) + 1
            
        # If session ended before step 4, record drop-off/exit link
        if len(path) <= 4:
            last_step = len(path)
            src = f"S{last_step}: {path[-1]}"
            dst = f"Exit (After Step {last_step})"
            node_set.add(src)
            node_set.add(dst)
            key = (src, dst)
            stage_transitions[key] = stage_transitions.get(key, 0) + 1

    node_list = sorted(list(node_set))
    node_index = {node: idx for idx, node in enumerate(node_list)}
    
    links = []
    for (src, dst), value in stage_transitions.items():
        links.append({
            "source": node_index[src],
            "target": node_index[dst],
            "source_name": src,
            "target_name": dst,
            "value": int(value),
        })

    # Sort links by value
    links.sort(key=lambda x: x["value"], reverse=True)

    # 3. Top Complete Navigation Paths
    path_counts = session_paths["path"].apply(lambda p: " -> ".join(p)).value_counts().head(10)
    top_paths = [
        {"path": path_str, "count": int(cnt), "pct": round(cnt / len(session_paths) * 100, 2)}
        for path_str, cnt in path_counts.items()
    ]

    # 4. Entry Pages (First page of session)
    entry_counts = session_paths["path"].apply(lambda p: p[0]).value_counts().head(8)
    entry_pages = [
        {"page": page, "entries": int(cnt), "pct": round(cnt / len(session_paths) * 100, 2)}
        for page, cnt in entry_counts.items()
    ]

    # 5. Exit Pages (Last page of session)
    exit_counts = session_paths["path"].apply(lambda p: p[-1]).value_counts().head(8)
    exit_pages = [
        {"page": page, "exits": int(cnt), "pct": round(cnt / len(session_paths) * 100, 2)}
        for page, cnt in exit_counts.items()
    ]

    # 6. Journey Length Distribution (Number of pages in session)
    length_counts = session_paths["path"].apply(len).value_counts().sort_index()
    journey_lengths = [
        {"length": int(k), "sessions": int(v), "pct": round(v / len(session_paths) * 100, 2)}
        for k, v in length_counts.items()
    ]

    # 7. Drop-off page analysis (High exit rate)
    page_visits = df_sorted["page_url"].value_counts()
    page_exits = df_sorted[df_sorted["is_exit_page"] == True]["page_url"].value_counts()
    drop_off_pages = []
    for page, visits in page_visits.head(10).items():
        exits = int(page_exits.get(page, 0))
        drop_off_rate = round((exits / max(visits, 1)) * 100, 2)
        drop_off_pages.append({
            "page": page,
            "visits": int(visits),
            "exits": exits,
            "drop_off_rate": drop_off_rate
        })
    drop_off_pages.sort(key=lambda x: x["drop_off_rate"], reverse=True)

    # 8. Sample Individual Anonymized Sessions for Interactive Explorer
    sample_session_ids = session_paths["session_id"].head(20).tolist()
    sample_sessions = []
    for s_id in sample_session_ids:
        s_events = df_sorted[df_sorted["session_id"] == s_id]
        if s_events.empty:
            continue
        first_evt = s_events.iloc[0]
        last_evt = s_events.iloc[-1]
        sample_sessions.append({
            "session_id": s_id,
            "user_id": first_evt["user_id"],
            "timestamp": first_evt["timestamp"],
            "device": first_evt["device_type"],
            "traffic_source": first_evt["traffic_source"],
            "country": first_evt["country"],
            "pages_visited": int(len(s_events)),
            "duration_seconds": int(first_evt["session_duration_seconds"]),
            "converted": bool(s_events["is_conversion"].any()),
            "path": s_events["page_url"].tolist(),
            "time_per_page": s_events["time_on_page_seconds"].tolist()
        })

    return {
        "nodes": [{"name": n} for n in node_list],
        "links": links,
        "top_paths": top_paths,
        "entry_pages": entry_pages,
        "exit_pages": exit_pages,
        "journey_lengths": journey_lengths,
        "drop_off_pages": drop_off_pages,
        "sample_sessions": sample_sessions,
        "total_sessions_analyzed": len(session_paths)
    }
