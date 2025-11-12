import React, { useState } from "react";
import mockTasks from "../data/MockTasks";
import ToDoTaskCard from "./ToDoTaskCard";
import ToDoForm from "./ToDoForm";
import ToDoHook from "../hooks/ToDoHook";

export default function TodoTask() {
  const [data, setData] = useState(mockTasks);
  const { form, handleChange, handleSend, handleEdit, handleDelete, editIndex } =
  ToDoHook(data, setData);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>My Todo List</h2>

      <ToDoForm
        form={form}
        handleChange={handleChange}
        handleSend={handleSend}
        editIndex={editIndex}
      />

      <ToDoTaskCard data={data} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
