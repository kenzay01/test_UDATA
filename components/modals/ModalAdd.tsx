"use client";

import { Task } from "@/types/task";
import { useState } from "react";
import styles from "./ModalAdd.module.css";
import { X } from "lucide-react";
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
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2 className={styles.modalTitle}>Add Task</h2>
        <form
          onSubmit={(e) => {
            handleSubmitForm(e);
          }}
          className={styles.form}
        >
          <input
            name="taskName"
            placeholder="Task Name"
            required
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.addButton}>
            Add
          </button>
        </form>
        <button onClick={onClose} className={styles.closeButton}>
          <X />
        </button>
      </div>
    </div>
  );
}
