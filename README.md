# TrafficIQ – Web Traffic & User Behavior Intelligence Platform

> **Understand Traffic. Discover Behavior. Improve Engagement.**  
> *Data Analytics Internship – Task 3*

---

## 1. Project Overview

**TrafficIQ** is an enterprise-grade web traffic and user behavior analytics platform engineered from scratch. It solves the core challenges of modern product analytics: examining web traffic patterns, understanding visitor behavior, mapping granular sequential navigation journeys, diagnosing multi-step conversion funnel drop-offs, and generating automated prescriptive insights.

Inspired by industry-leading intelligence platforms such as **Mixpanel**, **Amplitude**, **Google Analytics 4**, and **Microsoft Clarity**, TrafficIQ delivers a premium visual experience with glassmorphism, ambient lighting, customizable theme palettes, and over 40 interactive visualizations connected to a high-performance Python analytics engine.

---

## 2. Problem Statement & Objectives

### Problem Statement
Digital enterprises capture millions of fragmented event logs but struggle to synthesize cohesive user journey narratives. Traditional analytics tools often obscure where and why visitors abandon multi-step funnels, suffer from static visualizations, and fail to provide actionable recommendations.

### Objectives
- **Analyze Traffic Patterns**: Decode hourly peaks, diurnal curves, weekday vs. weekend velocity, and organic vs. paid channel ratios.
- **Understand Visitor Behavior**: Quantify session duration histograms, scroll depth absorption, and composite behavioral radar dimensions.
- **Map User Journeys (Flagship)**: Model page-to-page transitions across 4,300+ sessions using an interactive multi-stage Sankey diagram.
- **Diagnose Conversion Funnels**: Track 5 distinct stages (*Entry → Product View → Add to Cart → Checkout → Purchase*) and automatically isolate drop-off bottlenecks.
- **Attribute Traffic Acquisition**: Analyze 7 primary sources, treemap shares, and top referring domain conversions.
- **Benchmark Hardware & Geography**: Profile mobile vs. desktop responsiveness, browser usage, and international hotspot density.
- **Prescribe Intelligence**: Generate dynamic anomaly alerts and prioritized UX recommendations without external AI API dependencies.
- **Enable Enterprise Reporting**: Facilitate dataset ingestion (CSV, JSON, Excel) and downloadable executive dossiers (CSV, PDF).

---

## 3. Technology Stack

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling & Design System**: Tailwind CSS (with custom midnight navy palette, glowing mesh gradients, and glassmorphic card utilities)
- **Icons**: Lucide React
- **Data Visualizations**: Recharts (Area, Bar, Line, Pie, Radar, Scatter), custom SVG Sankey diagram engine, and SVG Equirectangular World Map
- **Routing**: React Router DOM v6 with SPA fallback support

### Backend Architecture
- **Framework**: Python 3.12 with FastAPI
- **Data Processing**: Pandas 2.2+ and NumPy 1.26+
- **Data Validation & Schemas**: Pydantic v2
- **Server**: Uvicorn ASGI production server
- **Quality Assurance**: Pytest 8+ with HTTPX test client

### Deployment & Infrastructure
- **Containerization**: Multi-stage Dockerfile (Node 20 builder + Python 3.12 slim runtime)
- **Deployment Platform**: Render Free Tier Web Service (single unified full-stack architecture)
- **Memory Footprint**: Optimized for < 180 MB runtime RAM (well within 512 MB free tier limits)

---

## 4. Complete Platform Pages (All 15 Routes)

| # | Route | Page Name | Core Highlights & Visualizations |
|---|---|---|---|
| 1 | `/` | **Landing Page** | Starry globe hero, ambient particle mesh, live interactive preview, tech stack, and feature showcase. |
| 2 | `/dashboard` | **Overview Dashboard** | 8 KPI cards with sparklines, multi-series traffic area chart, source donut, top pages horizontal bar chart, new vs. returning stacked chart, device breakdown, and recent activity feed. |
| 3 | `/traffic` | **Traffic Analysis** | Daily line chart, 24-hour diurnal curve, organic vs. paid area chart, and 30-day calendar density heatmap. |
| 4 | `/behavior` | **User Behavior Analysis** | 6-dimension behavioral radar spider chart, session duration histogram, scroll depth percentiles, 0–100 engagement gauge, and pages vs. duration scatter plot. |
| 5 | `/journeys` | **User Journey Mapping (Flagship)** | Large interactive 5-stage Sankey diagram with bezier ribbons, top navigation paths, critical drop-off pages, entry/exit page distribution, and individual session path explorer. |
| 6 | `/funnel` | **Conversion Funnel Analysis** | 5-stage progression visualization, stage drop-off bars, automated bottleneck detector, device-wise and source-wise funnel breakdowns, and daily conversion trend. |
| 7 | `/sources` | **Traffic Source Analytics** | Acquisition donut chart, channel conversion bar chart, and referring domain rankings table. |
| 8 | `/devices` | **Device & Browser Analytics** | Mobile vs. desktop vs. tablet cards, browser horizontal bar chart, operating system distribution, screen resolutions, and usability advice. |
| 9 | `/geography` | **Geographic Analytics** | Interactive SVG World Map with pulsing radar hotspots, country conversion rankings, and top metropolitan cities table. |
| 10 | `/heatmap` | **Heatmap Analysis** | 7-day × 24-hour traffic intensity matrix with hover tooltips, peak window detection, and synthetic viewport click coordinate sample. |
| 11 | `/pages` | **Page Performance Analytics** | Top viewed pages scorecards, searchable/sortable/paginated data table with entry/exit counts, exit rates, conversion contribution, and CSV export. |
| 12 | `/insights` | **Smart Insights & Recommendations** | Heuristic anomaly detection, high bounce rate alerts, priority matrix (High/Medium/Low), affected segments, and suggested actions. |
| 13 | `/dataset` | **Dataset Management** | Drag-and-drop CSV/JSON/Excel upload, data quality score gauge, completeness donut, issue log, sample reset, and active CSV download. |
| 14 | `/reports` | **Reports & Export** | Executive summary, traffic, device, and page dossiers, CSV export, and print-friendly PDF layout. |
| 15 | `/settings` | **Platform Settings** | Dark/Light/System theme switch, accent palette (Purple, Blue, Cyan, Emerald), reduced-motion accessibility toggle, and reset preferences. |

---

## 5. Over 40 Functional Visualizations

1. **Multi-Series Traffic Growth Area Chart** (Visitors vs Sessions)
2. **Traffic Acquisition Share Donut Chart** (Channel percentages)
3. **Top Performing Pages Horizontal Bar Chart** (View volume ranking)
4. **New vs. Returning Visitors Stacked Bar Chart** (Retention breakdown)
5. **Device Form-Factor Progress Bars** (Desktop, Mobile, Tablet)
6. **Recent Activity Live Event Stream Cards**
7. **8 KPI Sparkline Mini-Curves** (Visitors, Sessions, Pageviews, Duration, Bounce, Engagement, Conversion, Returning)
8. **Daily Traffic Volume Line Chart**
9. **24-Hour Diurnal Hourly Distribution Bar Chart** (0h to 23h)
10. **Organic vs. Paid Traffic Area Comparison**
11. **30-Day Calendar Activity Grid Matrix**
12. **6-Axis Behavioral Radar Spider Chart** (Curiosity, Velocity, Depth, Retention, Conversion, Frequency)
13. **Session Duration Binned Histogram** (0–30s, 31–60s, 1–2m, 2–5m, 5m+)
14. **Scroll Depth Percentile Bars** (25%, 50%, 75%, 100%)
15. **User Engagement Index Semicircular Radial Gauge** (0–100)
16. **Session Exploration vs. Dwell Duration Scatter Plot**
17. **Active vs. Bounced Ratio Donut Chart**
18. **Flagship Multi-Stage Bezier Sankey Diagram** (5 columns with interactive hover ribbons)
19. **Most Common Navigation Paths Frequency Bars**
20. **Critical Drop-Off Pages Intensity Badges**
21. **Primary Entry Pages Frequency Bars**
22. **Primary Exit Pages Frequency Bars**
23. **Individual Session Step-by-Step Path Ribbon Explorer**
24. **5-Stage Interactive Gradient Conversion Funnel Bars**
25. **Stage-Wise Drop-Off Percentage Indicators**
26. **Device-Wise Segmented Funnel Comparison Cards**
27. **Source-Wise Segmented Funnel Comparison Cards**
28. **Daily Conversion Rate Trend Line Chart**
29. **Channel Conversion Quality Bar Chart**
30. **Top Referring Domains Conversion Table**
31. **Form-Factor Performance Scorecards** (Bounce, Conv, Dwell)
32. **Browser Usage Horizontal Bar Chart** (Chrome, Safari, Edge, Firefox, Opera)
33. **Operating System Distribution Bar Chart** (Windows, macOS, iOS, Android, Linux)
34. **Screen Resolution Distribution Ranking**
35. **Equirectangular World Map with Pulsing Hotspot Radar Nodes**
36. **Country-Level Conversion Efficiency Bar Chart**
37. **Metropolitan City Session Rankings**
38. **7×24 Day-of-Week vs. Hour-of-Day Traffic Intensity Heatmap**
39. **Viewport Coordinate Click Density Heatmap Simulation**
40. **Smart Insight Priority Matrix Indicator Cards** (High, Medium, Low)
41. **Statistical Anomaly Z-Score Log Cards**
42. **Dataset Quality Hygiene Semicircular Gauge**
43. **Data Completeness Donut Chart**
44. **Raw Dataset Schema Interactive Preview Table**
45. **Landing Page Interactive Growth Wave Chart**

---

## 6. Dataset Description

The application includes a realistic synthetic dataset generated with reproducible seed 42 (`data/website_traffic_10000.csv`):
- **Records**: 12,000 distinct event records
- **Sessions**: 4,391 coherent multi-page user sessions
- **Users**: 1,486 unique visitors
- **Timeframe**: 30 consecutive days (October 2026)
- **Columns (28 Total)**:
  `event_id`, `user_id`, `session_id`, `timestamp`, `event_type`, `page_url`, `page_title`, `previous_page`, `referrer`, `traffic_source`, `campaign`, `device_type`, `browser`, `operating_system`, `screen_width`, `screen_height`, `country`, `city`, `time_on_page_seconds`, `session_duration_seconds`, `click_count`, `scroll_depth_percent`, `click_x`, `click_y`, `is_new_visitor`, `is_exit_page`, `is_conversion`, `conversion_value`.

To regenerate the dataset:
```bash
python scripts/generate_dataset.py
```

---

## 7. Metric Definitions

- **Unique Visitors**: Count of distinct `user_id` values.
- **Total Sessions**: Count of distinct `session_id` values.
- **Total Pageviews**: Total count of pageview event rows.
- **Average Session Duration**: Sum of first `session_duration_seconds` for distinct sessions divided by total sessions (preventing duplicate summation across multi-page events).
- **Bounce Rate**: Percentage of sessions containing exactly 1 event record.
  $$\text{Bounce Rate} = \frac{\text{Sessions with 1 event}}{\text{Total Sessions}} \times 100$$
- **Engagement Rate**: $100\% - \text{Bounce Rate}$.
- **Conversion Rate**: Percentage of sessions achieving a verified purchase or registration event.
- **Exit Rate (Per Page)**: $\frac{\text{Exits on Page}}{\text{Total Pageviews on Page}} \times 100$.
- **Funnel Drop-Off**: $\frac{\text{Sessions in Stage } n - \text{Sessions in Stage } (n+1)}{\text{Sessions in Stage } n} \times 100$.

---

## 8. Local Setup & Execution Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### Step 1: Clone Repository
```bash
git clone https://github.com/<YOUR_USERNAME>/TrafficIQ.git
cd TrafficIQ
```

### Step 2: Set Up Python Backend
```bash
# Create and activate virtual environment (optional)
python -m venv .venv
# On Windows: .venv\Scripts\activate
# On Linux/macOS: source .venv/bin/activate

# Install requirements
pip install -r backend/requirements.txt
```

### Step 3: Build or Run Frontend
```bash
cd frontend
npm install

# For local development with hot reload:
npm run dev

# Or build production static assets:
npm run build
cd ..
```

### Step 4: Run Unified Full-Stack Application
```bash
uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
```
Open your browser at **`http://localhost:8000`**. The FastAPI server will serve both the React frontend and all API endpoints.

---

## 9. Automated Testing

Run the full automated test suite using pytest:
```bash
python -m pytest backend/tests/ -v
```
All 17 integration and schema tests will execute, validating:
- Dataset integrity and health check (`/api/health`)
- Overview KPIs and multi-series trend calculations
- User journey session clustering and Sankey nodes
- 5-stage conversion funnel logic
- Heatmap 7×24 grid dimensions
- Geographic hotspot coordinates
- Anomaly detection and recommendations
- SPA fallback client-side routing across all 15 routes

---

## 10. Production Deployment (Docker & Render)

TrafficIQ is configured for single-click deployment on Render:
- `Dockerfile`: Multi-stage build compiling React and bundling FastAPI.
- `render.yaml`: Infrastructure-as-code blueprint ready for the Render Free tier.
- Follow the detailed steps in [DEPLOYMENT.md](DEPLOYMENT.md).

---

## 11. License

Developed for the Data Analytics Internship – Task 3. Open source under the MIT License.
WEBSITE URL:https://trafficiq-web-traffic-user-behavior-fo4y.onrender.com/
