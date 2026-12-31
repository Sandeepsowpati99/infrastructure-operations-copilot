from pydantic import BaseModel
from .incident_severity import IncidentSeverity
from .incident_status import IncidentStatus
from datetime import datetime


class Incident(BaseModel):
    id:int
    description:str
    createdTime:datetime
    service:str
    status: IncidentStatus
    severity: IncidentSeverity