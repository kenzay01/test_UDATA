"use client";
// import styles from "./page.module.css";
import ListOfTasks from "@/components/ListOfTasks";
import { useTaskContext } from "../context/TaskContext";
import { useState } from "react";
import { Task } from "@/types/task";
export default function Home() {
  const { listOfTask } = useTaskContext();

  //filter
  const filterOptions = ["all", "completed", "incomplete"];
  const [pickedFilter, setPickedFilter] = useState("all");
  const handleFilterChange = (option: string) => {
    setPickedFilter(option);
  };
  const filteredTasks = listOfTask.filter((task) => {
    if (pickedFilter === "all") return true;
    if (pickedFilter === "completed") return task.completed;
    if (pickedFilter === "incomplete") return !task.completed;
  });

  //sorting
  const sortingOptions = ["newest", "oldest"];
  const [pickedSorting, setPickedSorting] = useState("newest");
  const handleSortingChange = (option: string) => {
    setPickedSorting(option);
  };

  const sortedTasks = [...filteredTasks].sort((a: Task, b: Task) => {
    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;

    if (pickedSorting === "newest") return bTime - aTime;
    if (pickedSorting === "oldest") return aTime - bTime;
    return 0;
  });

  return (
    <div>
      <div>
        <select
          name=""
          id="filtering"
          onChange={(e) => handleFilterChange(e.target.value)}
          value={pickedFilter}
        >
          {filterOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div>
        <select
          name=""
          id="sorting"
          onChange={(e) => handleSortingChange(e.target.value)}
          value={pickedSorting}
        >
          {sortingOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <ListOfTasks listOfTask={sortedTasks} />
    </div>
  );
}
