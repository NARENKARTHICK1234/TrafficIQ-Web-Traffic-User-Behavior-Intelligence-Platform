import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_fullstack_spa_root():
    response = client.get("/")
    assert response.status_code == 200
    assert "text/html" in response.headers["content-type"]
    assert "TrafficIQ" in response.text

def test_fullstack_spa_routes():
    routes = [
        "/dashboard",
        "/traffic",
        "/behavior",
        "/journeys",
        "/funnel",
        "/sources",
        "/devices",
        "/geography",
        "/heatmap",
        "/pages",
        "/insights",
        "/dataset",
        "/reports",
        "/settings",
    ]
    for route in routes:
        response = client.get(route)
        assert response.status_code == 200
        assert "text/html" in response.headers["content-type"]

def test_fullstack_api_routes():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["total_records"] >= 10000
