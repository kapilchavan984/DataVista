import React from "react";

export default function DataQualityGauge({
  score = 0,
}) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "16px",
        color: "white",
      }}
    >
      <h2>📊 Data Quality Score</h2>

      <div
        style={{
          marginTop: "20px",
          height: "30px",
          background: "#334155",
          borderRadius: "20px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${score}%`,
            height: "100%",
            background:
              score > 80
                ? "#10b981"
                : score > 50
                ? "#f59e0b"
                : "#ef4444",
          }}
        />
      </div>

      <h1
        style={{
          marginTop: "15px",
        }}
      >
        {score}%
      </h1>
    </div>
  );
}