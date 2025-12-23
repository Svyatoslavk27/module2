from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_create_task():
    response = client.post("/tasks", json={
        "id": 1,
        "title": "Test task",
        "deadline": "2025-11-01",
        "completed": False
    })
    assert response.status_code == 200
