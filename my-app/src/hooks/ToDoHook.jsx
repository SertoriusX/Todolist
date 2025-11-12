import { useState } from "react";

const ToDoHook = (data, setData) => {
  const [form, setForm] = useState({
    label: "",
    isDone: false,
  });

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!form.label.trim()) {
      alert("Please add a label");
      return;
    }

    if (editIndex !== null) {
      const updated = data.map((item, i) =>
        i === editIndex ? { ...form } : item
      );
      setData(updated);
      setEditIndex(null);
    } else {
      setData([...data, form]);
    }

    setForm({ label: "", isDone: false });
  };

  const handleEdit = (index) => {
    setForm(data[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = data.filter((_, i) => i !== index);
    setData(updated);

    if (index === editIndex) {
      setForm({ label: "", isDone: false });
      setEditIndex(null);
    }
  };

  return { form, handleChange, handleSend, handleEdit, handleDelete, editIndex };
};

export default ToDoHook;
