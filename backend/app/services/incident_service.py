
from app.models.incident import Incident
from app.repositories import incident_repository


def create_incident(incident: Incident) -> Incident:
    return incident_repository.create_incident(incident)


def get_all_incidents() -> list[Incident]:
    return incident_repository.get_all_incidents()


def get_incident_by_id(incident_id: int) -> Incident :
    incident =  incident_repository.get_incident_by_id(incident_id)
    if incident is None:
        raise ValueError(f"Incident with ID {incident_id} not found")

    return incident
