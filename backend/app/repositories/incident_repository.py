from app.models.incident import Incident

incidents: list[Incident] = []


def create_incident(incident: Incident) -> Incident:
    incidents.append(incident)
    return incident


def get_all_incidents() -> list[Incident]:
    return incidents


def get_incident_by_id(incident_id: int) -> Incident | None:
    for incident in incidents:
        if incident.id == incident_id:
            return incident

    return None
