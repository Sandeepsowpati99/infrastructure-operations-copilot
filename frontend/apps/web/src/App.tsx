import { useState } from "react";
import type { Incident } from "./components/IncidentCard";
import { IncidentList } from "./components/IncidentList";

const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 1,
    service: "Payment Gateway",
    description: "Timeout errors on checkout webhook retries.",
    severity: "CRITICAL",
    status: "OPEN", // <-- replace with an exact value from your Status type
    createdTime: new Date("2026-12-30T09:15:00"),
  },
  {
    id: 2,
    service: "Auth Service",
    description: "Elevated latency during OAuth token refresh.",
    severity: "HIGH",
    status: "INVESTIGATING", // <-- replace with an exact value from your Status type
    createdTime: new Date("2026-12-30T10:40:00"),
  },
  {
    id: 3,
    service: "Email Notifier",
    description: "Delayed delivery queue for password reset emails.",
    severity: "MEDIUM",
    status: "RESOLVED", // <-- replace with an exact value from your Status type
    createdTime: new Date("2026-12-30T11:20:00"),
  },
];

function App() {
  return (
    <div>
      <h1>Infrastructure Operations Copilot</h1>
      <p>Monitor and investigate infrastructure incidents.</p>
      <IncidentList incidents={INITIAL_INCIDENTS}/>
    </div>
  );
}

export default App;