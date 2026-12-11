from django.db import connection
from django.db.utils import OperationalError
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(["GET"])
@permission_classes([AllowAny])
def health_check(request):
    """Public endpoint used by the frontend to confirm API and database are reachable."""
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        database = "connected"
    except OperationalError:
        database = "unavailable"
    status_code = 200 if database == "connected" else 503
    return Response(
        {"service": "medifind-api", "status": "ok" if status_code == 200 else "degraded",
         "database": database, "engine": connection.vendor},
        status=status_code,
    )
