import React from "react";

export default function ToDoForm({
  form,
  handleChange,
  handleSend,
  editIndex,
}) {
  return (
    <form onSubmit={handleSend} style={{ marginBottom: "1rem" }}>
      <input
        type="text"
        name="label"
        placeholder="New task..."
        value={form.label}
        onChange={handleChange}
        style={{ marginRight: "8px" }}
      />
      <label>
        Done:
        <input
          type="checkbox"
          name="isDone"
          checked={form.isDone}
          onChange={handleChange}
          style={{ marginLeft: "4px" }}
        />
      </label>
      <button type="submit" style={{ marginLeft: "8px" }}>
        {editIndex !== null ? "Update" : "Add"}
      </button>
    </form>
  );
}
