import React from "react";

export default function KPICard({
  title,
  value,
  icon,
  color = "#3b82f6",
}) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "24px",
        borderRadius: "16px",
        borderLeft: `4px solid ${color}`,
        color: "white",
      }}
    >
      <div style={{ fontSize: "30px" }}>{icon}</div>

      <h4>{title}</h4>

      <h2>{value}</h2>
    </div>
  );
}