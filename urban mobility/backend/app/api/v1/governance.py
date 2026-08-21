from fastapi import APIRouter
from typing import List, Dict, Any
from app.schemas.schemas import GovernanceSummary

router = APIRouter(prefix="/governance", tags=["Municipal Governance Dashboard"])

MOCK_ISSUES = [
    {
        "id": 101,
        "issue_type": "pothole",
        "title": "Severe Pothole Cluster - MG Road Flyover Ramp",
        "description": "3 deep potholes detected causing vehicle deceleration & hazardous lane switching",
        "latitude": 12.9716,
        "longitude": 77.5946,
        "severity": "CRITICAL",
        "status": "ASSIGNED",
        "assigned_department": "PWD Road Repairs",
        "reported_at": "2026-08-20T08:30:00Z"
    },
    {
        "id": 102,
        "issue_type": "flood_risk",
        "title": "Silk Board Underpass Drain Clogging",
        "description": "Drainage capacity down 45%, water level reached 42cm during recent rainfall",
        "latitude": 12.9172,
        "longitude": 77.6228,
        "severity": "HIGH",
        "status": "IN_PROGRESS",
        "assigned_department": "Stormwater Drainage Dept",
        "reported_at": "2026-08-20T09:15:00Z"
    },
    {
        "id": 103,
        "issue_type": "traffic_signal_fault",
        "title": "Trinity Junction Controller Synchronization Failure",
        "description": "Signal sequence timing drift detected during peak emergency corridor activation",
        "latitude": 12.9720,
        "longitude": 77.6180,
        "severity": "MEDIUM",
        "status": "RESOLVED",
        "assigned_department": "Traffic Control Cell",
        "reported_at": "2026-08-20T07:10:00Z"
    }
]

@router.get("/summary", response_model=GovernanceSummary)
def get_governance_city_summary():
    """
    Returns city-wide smart road analytics summary for municipal authority dashboard.
    """
    return {
        "total_potholes_detected": 142,
        "critical_flood_zones": 3,
        "active_emergency_corridors": 1,
        "avg_city_road_health": 82.4,
        "resolved_issues_today": 18,
        "carbon_saved_kg": 1245.8
    }

@router.get("/issues", response_model=List[Dict[str, Any]])
def get_governance_issues():
    """
    Fetch list of municipal infrastructure action items, priority tags, and resolution status.
    """
    return MOCK_ISSUES

@router.put("/issues/{issue_id}/status")
def update_issue_status(issue_id: int, status: str):
    """
    Update repair status of reported road health/flood issue (ASSIGNED, IN_PROGRESS, RESOLVED).
    """
    for issue in MOCK_ISSUES:
        if issue["id"] == issue_id:
            issue["status"] = status.upper()
            return {"success": True, "issue": issue}
    return {"success": False, "message": "Issue ID not found"}
