import React from "react";

export default function ToDoTaskCard({ data, onEdit, onDelete }) {
  if (!data || data.length === 0) {
    return <p>No tasks yet. Add one above!</p>;
  }

  return (
    <div>
      {data.map((d, i) => (
        <div
          key={i}
          style={{
            marginBottom: "0.5rem",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <label
            style={{
              textDecoration: d.isDone ? "line-through" : "none",
              color: d.isDone ? "gray" : "black",
            }}
          >
            {d.label}
          </label>

          <button onClick={() => onEdit(i)}> Edit</button>
          <button
            onClick={() => onDelete(i)}
            style={{ color: "red", cursor: "pointer" }}
          >
             Delete
          </button>
        </div>
      ))}
    </div>
  );
}
