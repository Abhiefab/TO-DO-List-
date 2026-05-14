import { useState } from "react";

export default function TaskForm({ addTask }) {

  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask(title);
    setTitle("");
  };

 return (
  <form onSubmit={handleSubmit} className="task-form">
    <input
      type="text"
      placeholder="Enter task..."
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
    />

    <button type="submit">Add</button>
  </form>
);
}