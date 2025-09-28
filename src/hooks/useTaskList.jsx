/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import {  useDispatch, useSelector } from "react-redux";
import { getTasks } from "../store/tasksSlice";

export const useTaskList = () => {
  // getting tasks from redux store
  const { tasks, isLoadingList } = useSelector((state) => state.tasks);
  // for dispatching into redux store
  const dispatch = useDispatch();

  useEffect(()=>{
    if (tasks.length ===0 ) {
      dispatch(getTasks());
    }
  }, [dispatch])

  const [isCreate, setIsCreate] = useState(false);

  const [loadCount, setLoadCount] = useState(0);

  useEffect(() => {
    if (loadCount === 0 && !isLoadingList) {
      setLoadCount((prev) => prev + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingList]);

  // pending tasks

  const pendingTasks = tasks.filter((task) => task.status === "pending");

  // inprogresstasks
  const inProgressTasks = tasks.filter((task) => task.status === "inProgress");

  // completed tasks
  const completedTasks = tasks.filter((task) => task.status === "completed");

  // for managing is create modal or not
  const setShowfalse = () => {
    setIsCreate(false);
  };
  const setShowTrue = () => {
    setIsCreate(true);
  };

  return {
    isCreate,
    loadCount,
    pendingTasks,
    inProgressTasks,
    completedTasks,
    setShowfalse,
    setShowTrue,
    isLoadingList,
    tasks,
  };
};
