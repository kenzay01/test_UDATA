"use client";
import type { Task } from "../types/task";
import { useState } from "react";
import ModalConfirmDelete from "./modals/ModalConfirmDelete";
export default function TaskItem({
  task,
  onDelete,
  onComplete,
}: {
  task: Task;
  onDelete: (id: number) => void;
  onComplete: (id: number) => void;
}) {
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);

  const handleConfirmDeleteModalOpen = () => {
    setIsConfirmDeleteModalOpen(true);
  };
  const convertDate = (date: Date) => {
    return new Date(date).toLocaleString();
  };
  return (
    <>
      <div>
        {task.taskName}
        {task.completed ? " (Completed)" : ""}
        {<span>{convertDate(task.createdAt)}</span>}
        <button onClick={handleConfirmDeleteModalOpen}>Delete</button>
        <button onClick={() => onComplete(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>
      </div>
      {isConfirmDeleteModalOpen && (
        <ModalConfirmDelete
          onDelete={() => {
            onDelete(task.id);
            setIsConfirmDeleteModalOpen(false);
          }}
          onClose={() => setIsConfirmDeleteModalOpen(false)}
        />
      )}
    </>
  );
}
