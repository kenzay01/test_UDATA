"use client";
import type { Task } from "../types/task";
import { useState } from "react";
import ModalConfirmDelete from "./modals/ModalConfirmDelete";
import { useTaskContext } from "@/context/TaskContext";
import { Check, X, Trash } from "lucide-react";
import styles from "./TaskItem.module.css";
export default function TaskItem({ task }: { task: Task }) {
  const { deleteTask, completeTask } = useTaskContext();

  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);

  const handleConfirmDeleteModalOpen = () => {
    setIsConfirmDeleteModalOpen(true);
  };
  const convertDate = (date: Date) => {
    return new Date(date).toLocaleString();
  };
  return (
    <div className={styles.taskItem}>
      <div className={styles.taskInfo}>
        <div className={styles.taskHeader}>
          <h1 className={styles.taskName}>{task.taskName}</h1>
          {task.completed ? (
            <span className={styles.completed}>
              <Check className={styles.icon} />
              Complete
            </span>
          ) : (
            <span className={styles.incompleted}>
              <X className={styles.icon} />
              Incomplete
            </span>
          )}
        </div>
        {<span className={styles.date}>{convertDate(task.createdAt)}</span>}
      </div>
      <div className={styles.taskActions}>
        <button
          onClick={() => {
            completeTask(task.id);
          }}
          className={styles.button}
        >
          {task.completed ? "Mark Incomplete" : "Mark Complete"}
        </button>
        <button
          onClick={handleConfirmDeleteModalOpen}
          className={styles.deleteButton}
        >
          <Trash className={styles.icon} />
        </button>
      </div>
      {isConfirmDeleteModalOpen && (
        <ModalConfirmDelete
          onDelete={() => {
            deleteTask(task.id);
            setIsConfirmDeleteModalOpen(false);
          }}
          onClose={() => setIsConfirmDeleteModalOpen(false)}
        />
      )}
    </div>
  );
}
