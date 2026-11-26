import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.services.dataset_loader import dataset_manager

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["platform"] == "TrafficIQ"
    assert data["total_records"] >= 10000

def test_overview_endpoint():
    response = client.get("/api/overview")
    assert response.status_code == 200
    data = response.json()
    assert "kpis" in data
    assert "unique_visitors" in data["kpis"]
    assert "traffic_trend" in data
    assert len(data["traffic_sources"]) > 0

def test_traffic_endpoint():
    response = client.get("/api/traffic")
    assert response.status_code == 200
    data = response.json()
    assert "daily" in data
    assert "hourly" in data
    assert len(data["hourly"]) == 24

def test_behavior_endpoint():
    response = client.get("/api/behavior")
    assert response.status_code == 200
    data = response.json()
    assert "radar" in data
    assert "duration_histogram" in data
    assert "engagement_gauge" in data

def test_journeys_endpoint():
    response = client.get("/api/journeys")
    assert response.status_code == 200
    data = response.json()
    assert "nodes" in data
    assert "links" in data
    assert "top_paths" in data
    assert len(data["links"]) > 0

def test_funnel_endpoint():
    response = client.get("/api/funnel")
    assert response.status_code == 200
    data = response.json()
    assert "stages" in data
    assert len(data["stages"]) == 5
    assert "overall_conversion_rate" in data

def test_sources_endpoint():
    response = client.get("/api/sources")
    assert response.status_code == 200
    data = response.json()
    assert "sources" in data
    assert "treemap" in data

def test_devices_endpoint():
    response = client.get("/api/devices")
    assert response.status_code == 200
    data = response.json()
    assert "devices" in data
    assert "browsers" in data

def test_geography_endpoint():
    response = client.get("/api/geography")
    assert response.status_code == 200
    data = response.json()
    assert "countries" in data
    assert "hotspots" in data

def test_heatmap_endpoint():
    response = client.get("/api/heatmap")
    assert response.status_code == 200
    data = response.json()
    assert "matrix" in data
    assert len(data["matrix"]) == 7

def test_pages_endpoint():
    response = client.get("/api/pages")
    assert response.status_code == 200
    data = response.json()
    assert "pages" in data
    assert len(data["pages"]) > 0

def test_insights_endpoint():
    response = client.get("/api/insights")
    assert response.status_code == 200
    data = response.json()
    assert "insights" in data
    assert len(data["insights"]) > 0

def test_dataset_quality_endpoint():
    response = client.get("/api/datasets/quality")
    assert response.status_code == 200
    data = response.json()
    assert data["score"] >= 80
    assert data["completeness_pct"] > 90

def test_filter_functionality():
    response = client.get("/api/overview?device_type=Mobile")
    assert response.status_code == 200
    data = response.json()
    assert data["kpis"]["total_sessions"]["value"] > 0
