import { useReducer } from "react";
import { reducer, taslInitialValue } from "../reducers/taskReducer";
import { validateTaskData } from "../validations/taskValidations";
import { useDispatch, useSelector } from "react-redux";
import { createTask, updateTask } from "../store/tasksSlice";
export const useTasks = () => {
  const [state, localDispatch] = useReducer(reducer, taslInitialValue);

  // getting data from user store

  const { user } = useSelector((state) => state.auth);

  // for dispatching to store

  const globalDispatch = useDispatch();
    
  // for changing in task form
  const onTaskInputChange = (e) => {
    const { name, value } = e.target;
    localDispatch({ type: "createTaskData", name, value });
  };

  // for task form submission

  const onTaskSubmission = (e) => {
    e.preventDefault();

    // for checking data validations
    const errors = validateTaskData(state.createTaskData);

    if (Object.keys(errors).length === 0) {
      if (!("id" in state.createTaskData)) {
        globalDispatch(createTask({task: state.createTaskData, id:user.id}))
      }
      else{
        globalDispatch(updateTask(state.createTaskData))
      }
    } else {
      localDispatch({ type: "taskFormErr", value: errors });
    }
  };

  return {
    state,
    localDispatch,
    onTaskInputChange,
    onTaskSubmission,
  };
};
