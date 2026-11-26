# TrafficIQ – Production Deployment Guide

This guide provides end-to-end instructions for deploying **TrafficIQ – Web Traffic & User Behavior Intelligence Platform** to Render as a unified, full-stack Web Service using Docker or native Python runtime on the Free tier.

---

## 1. Architecture Overview

TrafficIQ is architected as a single unified service:
- **Frontend**: React 18 + Vite + Tailwind CSS compiled into production static assets (`frontend/dist`).
- **Backend**: FastAPI serving REST API endpoints (`/api/*`) and serving the React SPA with fallback routing for all 15 pages on a single unified port.
- **Data Engine**: Pandas & NumPy computing sessions, Sankey flows, funnels, and geographic telemetry directly from synthetic or user-uploaded datasets.

---

## 2. GitHub Repository Preparation

### Step 2.1: Initialize and Commit Locally

Open PowerShell or Terminal in the repository root (`c:\Users\Dell\OneDrive\Desktop\INTERNSHIP PROJECT 3`):

```bash
# 1. Initialize git repository if not already done
git init

# 2. Check untracked files
git status

# 3. Add all project files
git add .

# 4. Commit changes with a descriptive message
git commit -m "feat: complete TrafficIQ platform with 15 pages, Sankey journeys, and Docker config"
```

### Step 2.2: Push to GitHub

```bash
# Create a new repository on GitHub named "TrafficIQ"
# Link local repository and push:
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/TrafficIQ.git
git push -u origin main
```

---

## 3. Render Web Service Deployment

### Method A: Recommended Deployment via Docker (Zero Configuration)

1. Log in to your [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** in the top navigation bar and select **Web Service**.
3. Select **Build and deploy from a Git repository** and connect your `TrafficIQ` GitHub repository.
4. Configure the Web Service settings:
   - **Name**: `trafficiq`
   - **Region**: `Singapore (Southeast Asia)` or `Oregon (US West)`
   - **Branch**: `main`
   - **Root Directory**: `.` (leave blank for root)
   - **Runtime**: `Docker`
   - **Dockerfile Path**: `./Dockerfile`
   - **Docker Build Context**: `.`
   - **Instance Type**: `Free`
5. Expand **Advanced**:
   - **Health Check Path**: `/api/health`
   - **Environment Variables**:
     - `PORT` = `10000`
     - `ENVIRONMENT` = `production`
6. Click **Create Web Service**. Render will execute the multi-stage Docker build, compile the frontend, install backend requirements, and start Uvicorn.

---

### Method B: Native Python Runtime Alternative

If you prefer deploying without Docker:
1. **Runtime**: `Python 3`
2. **Build Command**:
   ```bash
   pip install -r backend/requirements.txt && cd frontend && npm install && npm run build
   ```
3. **Start Command**:
   ```bash
   uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT
   ```
4. **Health Check Path**: `/api/health`

---

## 4. Free Tier Operational Characteristics

- **Memory Limit**: Render Free Tier provides 512 MB RAM. TrafficIQ is optimized to utilize less than 180 MB under full synthetic telemetry load.
- **Cold Starts**: On the Free Tier, inactive services spin down after 15 minutes of idle time. The first request after idle may take 30–50 seconds to initialize.
- **Ephemeral Storage**: Free instances feature ephemeral disk storage. Any uploaded custom datasets will remain available for the current session; the standard 10,000+ record sample dataset (`data/website_traffic_10000.csv`) is baked into the image and will persist permanently across restarts.

---

## 5. Post-Deployment Verification Checklist

Once Render reports `Service is live`:

- [ ] **Health Endpoint**: Navigate to `https://<your-service>.onrender.com/api/health` – should return `{"status": "healthy", "platform": "TrafficIQ", ...}`.
- [ ] **Landing Page**: Navigate to `https://<your-service>.onrender.com/` – verify hero globe, ambient lighting, and interactive preview chart.
- [ ] **Overview Dashboard**: Verify all 8 KPI cards, multi-series area chart, and acquisition share donut render live data.
- [ ] **Journey Mapping (Flagship)**: Navigate to `/journeys` – test the interactive Sankey diagram, click nodes, inspect bezier transition ribbons and sample session paths.
- [ ] **Conversion Funnel**: Navigate to `/funnel` – verify 5-stage progression bars, drop-off rates, and device breakdown.
- [ ] **Interactive Heatmap**: Navigate to `/heatmap` – hover over the 7x24 grid tiles.
- [ ] **Geographic Map**: Navigate to `/geography` – hover over world map hotspot coordinates.
- [ ] **Reports & Print**: Navigate to `/reports` – test "Download CSV Report" and "Print / Save as PDF".
- [ ] **Dataset Upload**: Navigate to `/dataset` – test file upload or "Reset Sample Dataset".
