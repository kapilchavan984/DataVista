import React from "react";

export default function ActivityTimeline({
  activities = [],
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
      <h2>📅 Activity Timeline</h2>

      {activities.length === 0 ? (
        <p>No activity found</p>
      ) : (
        activities.map((item, index) => (
          <div
            key={index}
            style={{
              borderLeft:
                "3px solid #3b82f6",
              paddingLeft: "15px",
              marginBottom: "20px",
            }}
          >
            <h4>{item.title}</h4>

            <p>{item.description}</p>

            <small>{item.time}</small>
          </div>
        ))
      )}
    </div>
  );
}