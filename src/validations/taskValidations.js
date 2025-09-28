export const validateTaskData = (taskData) => {
// for storing errors
  const errors = {};

  // for name checks
  if (taskData.name === "") {
    errors.nameErr = "Please Enter the name";
  } else if (taskData.name && taskData.name.trim().length < 3) {
    errors.nameErr = "Please Enter the valid name";
  }

  // for date checks
  if (taskData.dueDate === "") {
    errors.dueDateErr = "Please Enter the date";
  }

  // for descriptions checks
  if (taskData.description === "") {
    errors.descriptionErr = "Please Enter the description";
  } else if (taskData.description && taskData.description.trim().length > 150) {
    errors.descriptionErr = "Description not grater than 150 characters";
  }

  return errors;
};
