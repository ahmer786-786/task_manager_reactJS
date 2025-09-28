// import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { CreateTaskModal } from "./CreateTaskModal";
import { DeleteTaskModal } from "./DeleteTaskModal";
import { updateTaskStatus } from "../store/tasksSlice";
// import { toast, ToastContainer } from "react-toastify";
import { useViewTask } from "../hooks/useViewTask";

export const ViewTask = () => {
  // for global store
  const dispatch = useDispatch();

  const { id } = useParams();
  // getting tasks from store
  const { tasks, isLoadingDelete, isLoadingStatus, error } = useSelector(
    (state) => state.tasks
  );

  // getting data from useViewTask hook
  const {
    taskData,
    task,
    setShowfalse,
    setDeleteBack,
    isDelete,
    isEdit,
    setIsEdit,
    setIsDelete,
    onShowSuccess
  } = useViewTask(tasks, isLoadingDelete, error, id);

  return (
    <>
      {/* <!-- bootstrap modal to Edit task  --> */}
      <DeleteTaskModal isDelete={isDelete} setDeleteBack={setDeleteBack} onShowSuccess={onShowSuccess} />

      {/* <!-- bootstrap modal to Edit task  --> */}
      <CreateTaskModal
        isEdit={isEdit}
        setShowfalse={setShowfalse}
        taskData={taskData}
      />
      <div className="mt-sm-5 mt-4 mb-4 d-flex justify-content-between align-items-center created-task-btn-div">
        <div className="d-flex align-items-center">
          <h4 className="fw-bold mb-0">Tasks</h4>
          <span className="ms-2 fs-3">{">"}</span>
          <p className="text-muted mb-0 ms-2">Task Name</p>
        </div>
        <button
          disabled={task && task.status === "completed"}
          className="submit_btn"
          id="createTask"
          onClick={() => setIsEdit(true)}
        >
          Edit Task
        </button>
      </div>
      <Link to="/tasks" className="back-task-btn">
        <img src="/componentsImages/arrow123.png" alt="left-arrow" />
      </Link>

      <div className="container-fluid px-0 mt-4">
        <div className="row">
          {/* <!-- main content chnaging point like task list and view task --> */}

          {task ? (
            <div className="col-12 mt-3" key={task.id}>
              <div className="task-view-container flex-column">
                <div className="card task-view-card position-relative">
                  <span className="time-line">
                    <span></span>
                  </span>
                  <div className="card-body px-0">
                    <div className="top-title-container">
                      <h5 className="card-title fw-bold">{task.name}</h5>
                      <div className="created-date">
                        <p className="mb-0">Date Created</p>
                        <span>{task.createdAt}</span>
                      </div>
                    </div>
                    <div>
                      <h6 className={`mb-2 task-status task-${task.status}`}>
                        {task.status}
                      </h6>
                    </div>
                    <div className="text-container">
                      <p className="card-text mb-0">{task.description}</p>
                      <div className="due-date">
                        <p className="mb-0">Due Date</p>
                        <span>{task.dueDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-link view-card-bottom mt-3">
                  <button
                    disabled={task && task.status === "completed"}
                    className={`submit_btn ${task.status}`}
                    onClick={() => {
                      if (task.status === "pending") {
                        dispatch(
                          updateTaskStatus({ status: "inProgress", id })
                        );
                      } else if (task.status === "inProgress") {
                        dispatch(updateTaskStatus({ status: "completed", id }));
                      }
                    }}
                  >
                    {!isLoadingStatus ? (
                      <span>
                        {" "}
                        {task.status === "pending" && "Work on it now"}
                        {task.status === "inProgress" && "Mark As Done"}
                        {task.status === "completed" &&
                          "This Task is completed"}
                      </span>
                    ) : (
                      <div
                        className="spinner-border text-light"
                        style={{ height: "20px", width: "20px" }}
                        role="status"
                      ></div>
                    )}
                  </button>
                  <button
                    className="delete-span"
                    onClick={() => setIsDelete(true)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                  <button
                    disabled={task && task.status === "completed"}
                    className="edit-span"
                    onClick={() => setIsEdit(true)}
                  >
                    <i className="fa-regular fa-pen-to-square"></i>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p>No task found</p>
          )}
        </div>
        {/* <!-- end row --> */}
      </div>
    </>
  );
};
