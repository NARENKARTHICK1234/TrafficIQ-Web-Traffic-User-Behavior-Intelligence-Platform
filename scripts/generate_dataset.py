"""
TrafficIQ - Synthetic Website Traffic & User Behavior Dataset Generator
Generates >= 10,000 realistic, session-consistent website activity records.
"""

import os
import random
from datetime import datetime, timedelta
import pandas as pd
import numpy as np

# Set reproducible random seed
RANDOM_SEED = 42
random.seed(RANDOM_SEED)
np.random.seed(RANDOM_SEED)

PAGES_CONFIG = [
    {"url": "/", "title": "Home", "category": "entry"},
    {"url": "/about", "title": "About Us", "category": "info"},
    {"url": "/products", "title": "Products Catalog", "category": "catalog"},
    {"url": "/products/details", "title": "Product Details", "category": "product"},
    {"url": "/pricing", "title": "Pricing & Plans", "category": "conversion"},
    {"url": "/blog", "title": "Engineering & Analytics Blog", "category": "content"},
    {"url": "/contact", "title": "Contact Sales", "category": "lead"},
    {"url": "/login", "title": "User Login", "category": "auth"},
    {"url": "/register", "title": "Create Account", "category": "auth"},
    {"url": "/cart", "title": "Shopping Cart", "category": "funnel"},
    {"url": "/checkout", "title": "Secure Checkout", "category": "funnel"},
    {"url": "/purchase-confirmation", "title": "Order Confirmed", "category": "conversion"},
    {"url": "/support", "title": "Help & Documentation", "category": "support"},
    {"url": "/faq", "title": "Frequently Asked Questions", "category": "support"},
]

TRAFFIC_SOURCES = [
    ("Organic Search", ["google.com", "bing.com", "duckduckgo.com"], 0.38),
    ("Direct", ["direct"], 0.24),
    ("Social Media", ["twitter.com", "linkedin.com", "youtube.com", "reddit.com"], 0.16),
    ("Referral", ["techcrunch.com", "producthunt.com", "github.com", "medium.com"], 0.10),
    ("Paid Search", ["google.com/ad", "bing.com/ad"], 0.07),
    ("Email", ["mail.google.com", "outlook.live.com"], 0.04),
    ("Other", ["internal-partner.org"], 0.01),
]

CAMPAIGNS = ["none", "summer_growth_2026", "q3_retargeting", "developer_newsletter", "brand_search_ads", "ai_summit_promo"]

DEVICE_CONFIGS = [
    {"type": "Desktop", "browsers": ["Chrome", "Edge", "Firefox", "Safari"], "os": ["Windows", "macOS", "Linux"], "screens": [(1920, 1080), (1440, 900), (1536, 864), (1366, 768)], "prob": 0.58},
    {"type": "Mobile", "browsers": ["Chrome", "Safari"], "os": ["iOS", "Android"], "screens": [(390, 844), (414, 896), (360, 800), (393, 852)], "prob": 0.36},
    {"type": "Tablet", "browsers": ["Safari", "Chrome"], "os": ["iOS", "Android"], "screens": [(768, 1024), (820, 1180)], "prob": 0.06},
]

GEOGRAPHY = [
    {"country": "United States", "cities": ["New York", "San Francisco", "Seattle", "Austin", "Chicago"], "prob": 0.35},
    {"country": "United Kingdom", "cities": ["London", "Manchester", "Edinburgh", "Bristol"], "prob": 0.14},
    {"country": "Germany", "cities": ["Berlin", "Munich", "Frankfurt", "Hamburg"], "prob": 0.11},
    {"country": "India", "cities": ["Bengaluru", "Mumbai", "Delhi", "Hyderabad", "Pune"], "prob": 0.12},
    {"country": "Canada", "cities": ["Toronto", "Vancouver", "Montreal", "Ottawa"], "prob": 0.08},
    {"country": "France", "cities": ["Paris", "Lyon", "Marseille"], "prob": 0.06},
    {"country": "Japan", "cities": ["Tokyo", "Osaka", "Kyoto"], "prob": 0.05},
    {"country": "Australia", "cities": ["Sydney", "Melbourne", "Brisbane"], "prob": 0.04},
    {"country": "Brazil", "cities": ["Sao Paulo", "Rio de Janeiro"], "prob": 0.03},
    {"country": "Netherlands", "cities": ["Amsterdam", "Rotterdam"], "prob": 0.02},
]

def generate_dataset(total_target_events=12000, output_path="data/website_traffic_10000.csv"):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    # 30-day time window leading up to end of October 2026
    base_end_date = datetime(2026, 10, 31, 23, 59, 59)
    days_span = 30
    
    user_pool_size = 2800
    user_ids = [f"usr_{i:05d}" for i in range(1, user_pool_size + 1)]
    user_first_seen = {}
    
    events = []
    event_counter = 1
    session_counter = 1
    
    # Pre-select geography distribution
    geo_weights = [g["prob"] for g in GEOGRAPHY]
    device_weights = [d["prob"] for d in DEVICE_CONFIGS]
    source_weights = [s[2] for s in TRAFFIC_SOURCES]
    
    while len(events) < total_target_events:
        session_id = f"ses_{session_counter:06d}"
        session_counter += 1
        
        # User selection (power-law: some returning users have multiple sessions)
        user_idx = int(np.random.exponential(scale=600)) % user_pool_size
        user_id = user_ids[user_idx]
        
        # Geographic and Device context is constant for a session
        geo = random.choices(GEOGRAPHY, weights=geo_weights)[0]
        country = geo["country"]
        city = random.choice(geo["cities"])
        
        dev_cfg = random.choices(DEVICE_CONFIGS, weights=device_weights)[0]
        device_type = dev_cfg["type"]
        browser = random.choice(dev_cfg["browsers"])
        os_name = random.choice(dev_cfg["os"])
        screen_w, screen_h = random.choice(dev_cfg["screens"])
        
        # Source & referrer
        src_entry = random.choices(TRAFFIC_SOURCES, weights=source_weights)[0]
        traffic_source = src_entry[0]
        referrer = random.choice(src_entry[1])
        campaign = "none" if traffic_source in ["Direct", "Referral"] else random.choice(CAMPAIGNS)
        
        # Session start timestamp with peak daytime hours
        day_offset = random.randint(0, days_span - 1)
        # Hour probability: peak 9-12 and 18-21
        hour_weights = [
            1, 1, 1, 1, 2, 3, 5, 8, 12, 16, 18, 17, 15, 14, 15, 16, 17, 18, 19, 18, 14, 10, 6, 3
        ]
        hour = random.choices(range(24), weights=hour_weights)[0]
        minute = random.randint(0, 59)
        second = random.randint(0, 59)
        session_start_time = base_end_date - timedelta(days=day_offset, hours=23 - hour, minutes=59 - minute, seconds=59 - second)
        
        is_new_visitor = user_id not in user_first_seen
        if is_new_visitor:
            user_first_seen[user_id] = session_start_time
            
        # Decide Journey Archetype:
        # 1: Bounce Session (single page) ~ 30%
        # 2: Funnel Journey (conversion path) ~ 25%
        # 3: Research / Product evaluation ~ 25%
        # 4: Content / Blog reader ~ 20%
        archetype = random.choices(["bounce", "funnel", "research", "content"], weights=[0.30, 0.28, 0.24, 0.18])[0]
        
        session_pages = []
        if archetype == "bounce":
            entry_url = random.choices(["/", "/blog", "/pricing", "/products"], weights=[0.60, 0.20, 0.12, 0.08])[0]
            session_pages.append(entry_url)
        elif archetype == "funnel":
            # Progression: Home -> Products -> Product Details -> Cart -> Checkout -> Purchase Confirmation
            funnel_stages = ["/", "/products", "/products/details", "/cart", "/checkout", "/purchase-confirmation"]
            # Drop off at random depth
            depth_weights = [0.15, 0.25, 0.25, 0.20, 0.15] # probability of reaching stage 1..5
            max_depth = random.choices([1, 2, 3, 4, 5], weights=depth_weights)[0]
            session_pages = funnel_stages[: max_depth + 1]
        elif archetype == "research":
            # Explore 2 to 5 pages
            path_candidates = [
                ["/", "/about", "/pricing"],
                ["/", "/products", "/pricing", "/contact"],
                ["/", "/faq", "/support"],
                ["/pricing", "/faq", "/contact"],
                ["/", "/products", "/products/details", "/faq"]
            ]
            session_pages = random.choice(path_candidates)
        else: # content
            path_candidates = [
                ["/blog", "/", "/pricing"],
                ["/blog", "/products", "/register"],
                ["/blog", "/about", "/contact"],
                ["/blog", "/pricing", "/checkout"]
            ]
            session_pages = random.choice(path_candidates)
            
        # Generate event records for this session
        num_steps = len(session_pages)
        current_time = session_start_time
        prev_url = ""
        
        session_events = []
        total_session_seconds = 0
        
        for step_idx, page_url in enumerate(session_pages):
            is_exit = (step_idx == num_steps - 1)
            page_meta = next(p for p in PAGES_CONFIG if p["url"] == page_url)
            
            # Time on page
            if is_exit and num_steps == 1:
                # Bounced session
                time_on_page = random.randint(5, 28)
            else:
                time_on_page = random.randint(20, 180)
                if page_url in ["/products/details", "/checkout", "/blog"]:
                    time_on_page += random.randint(30, 90)
            
            total_session_seconds += time_on_page
            
            # Clicks and scroll depth
            clicks = 0 if time_on_page < 10 else random.randint(1, 14)
            scroll = random.choice([25, 50, 75, 100]) if time_on_page > 15 else 25
            
            # Coordinate clicks
            click_x = int(random.uniform(0.1, 0.9) * screen_w) if clicks > 0 else 0
            click_y = int(random.uniform(0.1, 0.85) * screen_h) if clicks > 0 else 0
            
            is_conversion = (page_url == "/purchase-confirmation" or (page_url == "/register" and is_exit))
            conversion_val = round(random.choice([49.0, 99.0, 149.0, 249.0, 499.0]), 2) if is_conversion else 0.0
            
            event_type = "page_view"
            if is_conversion:
                event_type = "purchase" if page_url == "/purchase-confirmation" else "form_submit"
            elif clicks > 8:
                event_type = "click"
            elif scroll == 100 and time_on_page > 60:
                event_type = "scroll"
                
            record = {
                "event_id": f"evt_{event_counter:07d}",
                "user_id": user_id,
                "session_id": session_id,
                "timestamp": current_time.strftime("%Y-%m-%d %H:%M:%S"),
                "event_type": event_type,
                "page_url": page_url,
                "page_title": page_meta["title"],
                "previous_page": prev_url,
                "referrer": referrer if step_idx == 0 else "internal",
                "traffic_source": traffic_source,
                "campaign": campaign,
                "device_type": device_type,
                "browser": browser,
                "operating_system": os_name,
                "screen_width": screen_w,
                "screen_height": screen_h,
                "country": country,
                "city": city,
                "time_on_page_seconds": time_on_page,
                "session_duration_seconds": 0, # Will be set to total_session_seconds once calculated
                "click_count": clicks,
                "scroll_depth_percent": scroll,
                "click_x": click_x,
                "click_y": click_y,
                "is_new_visitor": is_new_visitor,
                "is_exit_page": is_exit,
                "is_conversion": is_conversion,
                "conversion_value": conversion_val,
            }
            
            session_events.append(record)
            event_counter += 1
            prev_url = page_url
            current_time += timedelta(seconds=time_on_page + random.randint(2, 6))
            
        # Backfill session_duration_seconds across all records of this session
        for r in session_events:
            r["session_duration_seconds"] = total_session_seconds
            
        events.extend(session_events)
        
    df = pd.DataFrame(events)
    # Sort chronologically
    df["timestamp_dt"] = pd.to_datetime(df["timestamp"])
    df = df.sort_values("timestamp_dt").drop(columns=["timestamp_dt"]).reset_index(drop=True)
    # Re-assign sequential event_id for clean presentation
    df["event_id"] = [f"evt_{i:07d}" for i in range(1, len(df) + 1)]
    
    df.to_csv(output_path, index=False)
    print(f"Dataset successfully created at {output_path} with {len(df)} records across {df['session_id'].nunique()} sessions and {df['user_id'].nunique()} users.")
    return df

if __name__ == "__main__":
    generate_dataset()
