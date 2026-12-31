import { StatusBadge, type Status } from "./StatusBadge";

export type Severity = "CRITICAL" | "HIGH" | "MEDIUM";

export interface Incident {
  id: number;
  description: string;
  status: Status;
  createdTime: Date;
  service: string;
  severity: Severity;
}

interface IncidentCardProps {
  incident: Incident;
}

export function IncidentCard({ incident }: IncidentCardProps) {
  return (
    <article>
        <strong>{incident.service}</strong>
        <span> {incident.description} </span>
        <StatusBadge status={incident.status} />
        <span> Severity: <strong>{incident.severity} </strong></span>
        <time dateTime={incident.createdTime.toISOString()}>
    {incident.createdTime.toLocaleString()}
</time>
    </article>
  );
}