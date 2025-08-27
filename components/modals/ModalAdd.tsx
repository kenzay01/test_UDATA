"use client";

import { Task } from "@/types/task";
import { useState } from "react";

export default function ModalAdd({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (task: Task) => void;
}) {
  const [taskName, setTaskName] = useState("");
  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: Task = {
      id: Date.now(),
      taskName,
      createdAt: new Date(),
      completed: false,
    };
    onAdd(newTask);
  };
  return (
    <div>
      <h2>Add Task</h2>
      <form
        onSubmit={(e) => {
          handleSubmitForm(e);
        }}
      >
        <input
          name="taskName"
          placeholder="Task Name"
          required
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <button onClick={onClose}>Close</button>
    </div>
  );
}
