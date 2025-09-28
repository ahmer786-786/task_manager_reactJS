export const taslInitialValue = {
  createTaskData: {
    name: "",
    priority: "low",
    dueDate: "",
    description: "",
  },

  taskFormErr: {
    nameErr: "",
    priorityErr: "",
    dueDateErr: "",
    descriptionErr: "",
  },
};

export const reducer = (state, action) => {
  switch (action.type) {
    case "createTaskData":
      if (action.editData) {
        return { ...state, createTaskData: action.value };
      } else {
        return {
          ...state,
          createTaskData: {
            ...state.createTaskData,
            [action.name]: action.value,
          },
        };
      }
    case "taskFormErr":
      return {
        ...state,
        taskFormErr: action.value,
      };

    default:
      return taslInitialValue;
  }
};
