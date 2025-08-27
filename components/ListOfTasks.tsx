"use client";
import { Task } from "../types/task";
import TaskItem from "./TaskItem";

export default function ListOfTasks({ listOfTask }: { listOfTask: Task[] }) {
  if (listOfTask.length === 0) {
    return <p>No tasks available.</p>;
  }
  return (
    <div>
      {listOfTask.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
