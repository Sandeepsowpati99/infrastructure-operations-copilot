import { IncidentCard, type Incident } from "./IncidentCard";

export interface IncidentListProps {
  incidents: Incident[];
}

export function IncidentList({ incidents }: IncidentListProps) {
  return (
    <article>
      {incidents.length === 0 ? (
        <p>No incidents found.</p>
      ) : (
        incidents.map((incident) => (
          <IncidentCard
            key={incident.id}
            incident={incident}
          />
        ))
      )}
    </article>
  );
}