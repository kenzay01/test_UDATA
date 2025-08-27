"use client";
import styles from "./page.module.css";
import ListOfTasks from "@/components/ListOfTasks";
import { useTaskContext } from "../context/TaskContext";
import { useState } from "react";
import { Task } from "@/types/task";
import { SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";
import {
  ArrowUpWideNarrow,
  ArrowDownWideNarrow,
  BadgePlus,
} from "lucide-react";

import ModalAdd from "@/components/modals/ModalAdd";
export default function Home() {
  const { listOfTask, addTask } = useTaskContext();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  //filter
  const filterOptions = ["all", "completed", "incomplete"];
  const [pickedFilter, setPickedFilter] = useState("all");
  const handleFilterChange = (option: string) => {
    setPickedFilter(option);
  };
  const filteredTasks = useMemo(() => {
    return listOfTask.filter((task) => {
      if (pickedFilter === "all") return true;
      if (pickedFilter === "completed") return task.completed;
      if (pickedFilter === "incomplete") return !task.completed;
    });
  }, [listOfTask, pickedFilter]);

  //sorting
  const sortingOptions = ["newest", "oldest"];
  const [pickedSorting, setPickedSorting] = useState("newest");
  const handleSortingChange = (option: string) => {
    setPickedSorting(option);
  };

  const sortedTasks = useMemo(() => {
    return filteredTasks.sort((a: Task, b: Task) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;

      if (pickedSorting === "newest") return bTime - aTime;
      if (pickedSorting === "oldest") return aTime - bTime;
      return 0;
    });
  }, [filteredTasks, pickedSorting]);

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

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.filtering}>
          <div className={styles.labelComponent}>
            <SlidersHorizontal className={styles.icon} />
            <label htmlFor="filtering" className={styles.label}>
              Filter by status
            </label>
          </div>
          <select
            name=""
            id="filtering"
            onChange={(e) => handleFilterChange(e.target.value)}
            value={pickedFilter}
            className={styles.select}
          >
            {filterOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filtering}>
          <div className={styles.labelComponent}>
            {pickedSorting === "newest" ? (
              <ArrowUpWideNarrow className={styles.icon} />
            ) : (
              <ArrowDownWideNarrow className={styles.icon} />
            )}
            <label htmlFor="sorting" className={styles.label}>
              Sort by date
            </label>
          </div>
          <select
            name=""
            id="sorting"
            onChange={(e) => handleSortingChange(e.target.value)}
            value={pickedSorting}
            className={styles.select}
          >
            {sortingOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleOpenAddModal} className={styles.button}>
          <span>
            <BadgePlus className={styles.iconAdd} />
            Add Task
          </span>
        </button>
      </div>

      <ListOfTasks listOfTask={sortedTasks} />
      {isAddModalOpen && (
        <ModalAdd onClose={handleCloseAddModal} onAdd={handleAddTask} />
      )}
    </div>
  );
}
