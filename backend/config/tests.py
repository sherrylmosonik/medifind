import pytest
from django.urls import reverse


@pytest.mark.django_db
def test_health_check_reports_connected_database(client):
    response = client.get(reverse("health-check"))
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["database"] == "connected"
    assert body["engine"] == "postgresql"
