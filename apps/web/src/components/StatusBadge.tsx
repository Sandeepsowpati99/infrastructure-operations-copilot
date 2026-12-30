
import type { CSSProperties } from "react";

export type Status = "OPEN" | "INVESTIGATING" | "RESOLVED";

interface StatusBadgeProps {
  status: Status;
}

interface StatusConfig {
  label: string;
  backgroundColor: string;
  color: string;
}

const STATUS_CONFIG: Readonly<Record<Status, StatusConfig>> = {
  OPEN: {
    label: "Open",
    backgroundColor: "#FEE2E2",
    color: "#991B1B",
  },
  INVESTIGATING: {
    label: "Investigating",
    backgroundColor: "#FEF3C7",
    color: "#92400E",
  },
  RESOLVED: {
    label: "Resolved",
    backgroundColor: "#DCFCE7",
    color: "#166534",
  },
};

const badgeStyle: CSSProperties = {
  display: "inline-block",
  padding: "4px 12px",
  borderRadius: "16px",
  fontSize: "0.875rem",
  fontWeight: 600,
  whiteSpace: "nowrap",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      style={{
        ...badgeStyle,
        backgroundColor: config.backgroundColor,
        color: config.color,
      }}
    >
      {config.label}
    </span>
  );
}
