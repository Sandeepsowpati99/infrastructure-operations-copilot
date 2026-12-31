from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException
from app.models.incident import Incident
from app.models.incident_status import IncidentStatus
from app.models.incident_severity import IncidentSeverity
from app.services import incident_service

router = APIRouter(
    prefix="/incidents",
    tags=["incidents"],
    responses={404: {"description": "Not found"}},
)

@router.get("", response_model=list[Incident])
async def list_incidents():
    return incident_service.get_all_incidents()

@router.get("/{incident_id}", response_model=Incident)
async def get_incident(incident_id: int):
    try:
        return incident_service.get_incident_by_id(incident_id)
    except ValueError as ve:
        raise HTTPException(
            status_code=404,
            detail=str(ve)
        )

@router.post("", response_model=Incident, status_code=status.HTTP_201_CREATED)
async def create_incident(incident:Incident):
    return incident_service.create_incident(incident)
