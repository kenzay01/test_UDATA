"use client";
import { Task } from "../types/task";
import TaskItem from "./TaskItem";
import { useState, useEffect } from "react";
import ModalAdd from "./modals/ModalAdd";
import { useTaskContext } from "../context/TaskContext";
import ModalConfirmDelete from "./modals/ModalConfirmDelete";
export default function ListOfTasks({ listOfTask }: { listOfTask: Task[] }) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const { addTask, deleteTask, completeTask } = useTaskContext();

  const [filteredTasks, setFilteredTasks] = useState<Task[]>(listOfTask);

  useEffect(() => {
    setFilteredTasks(listOfTask);
  }, [listOfTask]);

  const handleOpenAddModal = () => {
    setIsAddModalOpen(true);
  };
  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
  };
  const handleAddTask = (task: Task) => {
    addTask(task);
    setIsAddModalOpen(false);
  };

  const handleConfirmDeleteModalOpen = () => {
    setIsConfirmDeleteModalOpen(true);
  };

  return (
    <>
      <div>
        <button onClick={handleOpenAddModal}>add task</button>
        <div>
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onComplete={completeTask}
            />
          ))}
        </div>
      </div>
      {isAddModalOpen && (
        <ModalAdd onClose={handleCloseAddModal} onAdd={handleAddTask} />
      )}
    </>
  );
}
