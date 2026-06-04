import React from "react";

export default function RecentFiles({
  files = [],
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
      <h2>📁 Recent Uploads</h2>

      <table
        width="100%"
        style={{
          marginTop: "15px",
          color: "white",
        }}
      >
        <thead>
          <tr>
            <th align="left">File</th>
            <th align="left">Status</th>
            <th align="left">Rows</th>
          </tr>
        </thead>

        <tbody>
          {files.length === 0 ? (
            <tr>
              <td colSpan="3">
                No uploaded files
              </td>
            </tr>
          ) : (
            files.map((file) => (
              <tr key={file.id}>
                <td>{file.filename}</td>
                <td>{file.status}</td>
                <td>{file.row_count}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}