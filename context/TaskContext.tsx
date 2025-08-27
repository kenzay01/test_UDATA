"use client";

import { createContext, useContext, useState, useEffect, use } from "react";
import { Task } from "../types/task";

interface TaskContextType {
  listOfTask: Task[];
  addTask: (task: Task) => void;
  deleteTask: (taskId: number) => void;
  completeTask: (taskId: number) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [listOfTask, setListOfTask] = useState<Task[]>([]);
  const addTask = (task: Task) => {
    setListOfTask((prev) => [...prev, task]);

    // Save to local storage
    localStorage.setItem("tasks", JSON.stringify([...listOfTask, task]));
  };

  const deleteTask = (taskId: number) => {
    setListOfTask((prev) => prev.filter((task) => task.id !== taskId));

    // Update local storage
    const updatedTasks = listOfTask.filter((task) => task.id !== taskId);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const completeTask = (taskId: number) => {
    setListOfTask((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );

    // Update local storage
    const updatedTasks = listOfTask.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  //get from local storage
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setListOfTask(JSON.parse(storedTasks));
    }
  }, []);

  const value = { listOfTask, addTask, deleteTask, completeTask };
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};
