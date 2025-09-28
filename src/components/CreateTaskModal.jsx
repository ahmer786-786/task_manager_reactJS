import { useTasks } from "../hooks/useTasks";
import { useCreateTaskModal } from "../hooks/useCreateTaskModal";

export const CreateTaskModal = ({
  //getting data as a prop from view task and task list componnets
  isCreate,
  setShowfalse,
  isEdit,
  taskData,
}) => {
  // getting from useTask hook
  const { state, onTaskInputChange, onTaskSubmission, localDispatch } =
    useTasks();

  const { modalRef, hideModal, isLoadingCreate, isLoadingUpdate, } = useCreateTaskModal(
    localDispatch,
    isEdit,
    setShowfalse,
    taskData,
    isCreate
  );
  

  return (
    <div
      className={`modal fade`}
      id="create-task-modal"
      tabIndex="-1"
      aria-labelledby="create-task-modal"
      aria-hidden="false"
      ref={modalRef}
    >
      <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered create-task">
        <div className="modal-content">
          <div className="modal-header">
            <button
              type="button"
              className="btn-close"
              onClick={() => hideModal()}
            ></button>
          </div>
          <div className="modal-body">
            <h1 className="modal-title fs-5 mb-2 fw-bold">
              {isCreate ? "Create" : "Edit"} Task
            </h1>
            <form action="POST" onSubmit={(e) => onTaskSubmission(e)}>
              <div className="task-form-inputs mb-3">
                <div className="">
                  <label htmlFor="taskName" className="form-label">
                    Task Name
                  </label>
                  <input
                    type="text"
                    className="task-name _input"
                    autoComplete="off"
                    id="taskName"
                    name="name"
                    value={
                      // taskData.name ? taskData.name :
                      state.createTaskData.name
                    }
                    onChange={(e) => onTaskInputChange(e)}
                  />
                </div>
                <p
                  className={`${
                    state.taskFormErr.nameErr ? "d-block" : "d-none"
                  } form_error mb-1`}
                >
                  {state.taskFormErr.nameErr}
                </p>
              </div>
              <div className="task-form-inputs d-flex justify-content-between mb-3">
                <div>
                  <label htmlFor="taskPriority" className="form-label">
                    Task Priority
                  </label>
                  <select
                    className=" _input"
                    autoComplete="off"
                    aria-label="Default select example"
                    id="taskPriority"
                    name="priority"
                    value={state.createTaskData.priority}
                    onChange={(e) => onTaskInputChange(e)}
                  >
                    <option value="low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  <p
                    className={`${
                      state.taskFormErr.priorityErr ? "d-block" : "d-none"
                    } form_error mb-1`}
                  >
                    {state.taskFormErr.priorityErr}
                  </p>
                </div>
                <div className="">
                  <label htmlFor="dueDate" className="form-label">
                    Due Date
                  </label>
                  <input
                    type="date"
                    className=" _input"
                    autoComplete="off"
                    id="dueDate"
                    name="dueDate"
                    value={state.createTaskData.dueDate}
                    onChange={(e) => onTaskInputChange(e)}
                  />
                  <p
                    className={`${
                      state.taskFormErr.dueDateErr ? "d-block" : "d-none"
                    } form_error mb-1`}
                  >
                    {state.taskFormErr.dueDateErr}
                  </p>
                </div>
              </div>
              <div className="task-form-inputs mb-3">
                <div className="">
                  <label htmlFor="taskDescription" className="form-label">
                    Description
                  </label>
                  <textarea
                    className=" task-description _input"
                    autoComplete="off"
                    id="taskDescription"
                    rows="3"
                    name="description"
                    value={state.createTaskData.description}
                    onChange={(e) => onTaskInputChange(e)}
                  ></textarea>
                  <p
                    className={`${
                      state.taskFormErr.descriptionErr ? "d-block" : "d-none"
                    } form_error mb-1`}
                  >
                    {state.taskFormErr.descriptionErr}
                  </p>
                </div>
              </div>

              <button type="submit" className="submit_btn">
                {isLoadingCreate || isLoadingUpdate  ? (
                  <div
                    className="spinner-border text-light"
                    style={{ height: "20px", width: "20px" }}
                    role="status"
                  ></div>
                ) : isCreate ? (
                  "Create Task"
                ) : (
                  "Save Task"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
