import React from "react";

export default function TodoItem({ todo, onToggle, onDelete }) {
  const { id, text, completed } = todo;

  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        padding: "10px 14px",
        borderRadius: 10,
        backgroundColor: completed ? "#f0fdf4" : "#f9fafb",
        border: completed ? "1px solid #bbf7d0" : "1px solid #e5e7eb",
      }}
    >
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontWeight: 600,
            textDecoration: completed ? "line-through" : "none",
            color: completed ? "#888" : "#333",
          }}
        >
          {text}
        </div>

        <div
          style={{
            fontSize: 12,
            color: completed ? "#16a34a" : "#f59e0b",
          }}
        >
          {completed ? "Done" : "Pending"}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button
          type="button"
          onClick={() => onToggle(id)}
          style={{
            padding: "7px 12px",
            border: "none",
            borderRadius: 6,
            backgroundColor: completed ? "#64748b" : "#6366f1",
            color: "white",
            cursor: "pointer",
          }}
        >
          {completed ? "Undo" : "Toggle"}
        </button>

        <button
          type="button"
          onClick={() => onDelete(id)}
          style={{
            padding: "7px 12px",
            border: "none",
            borderRadius: 6,
            backgroundColor: "#ef4444",
            color: "white",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
