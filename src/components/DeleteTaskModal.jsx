// import { useEffect, useRef, useState } from "react";
import { Modal } from "bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { deleteTask } from "../store/tasksSlice";
import { useDeleteModal } from "../hooks/useDeleteModal";
export const DeleteTaskModal = ({ isDelete, setDeleteBack, onShowSuccess }) => {
  // accessing id of task from params
  const { id } = useParams();

  // dispatch for call store
  const globalDispatch = useDispatch();

  // form global store
  const { isLoadingDelete, error, tasks } = useSelector((state) => state.tasks);

  // getting dat from use delete modal hook
  const { hideDeleteModal, deleteTaskModal, task } = useDeleteModal(
    isDelete,
    setDeleteBack,
    id,
    error,
    isLoadingDelete,
    tasks
  );
  return (
    <>
      {/* // <!-- Modal --> */}
      <div
        className="modal globalModal deleteTaskModal fade"
        id="deleteTaskModal"
        tabIndex="-1"
        aria-labelledby="deleteTaskModal"
        aria-hidden="true"
        ref={deleteTaskModal}
      >
        <div className="modal-dialog  modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => hideDeleteModal()}
              >  <i className="fa-solid fa-xmark"></i></button>
              <h1 className="modal-title fs-3 fw-bold mb-3">Delete Task</h1>
              <p className="card-text mb-3" style={{ fontSize: "16px" }}>
                Are you sure you delete the task ‘
                <span className="fw-bolder">
                  {task && task.name}
                </span>
                ’ ? This task is in-progress?
              </p>
              <button
                type="button"
                className="del-btn submit_btn"
                onClick={() => hideDeleteModal()}
              >
                No
              </button>
              <button
                type="button"
                className="del-btn delete-modal-close-btn"
                onClick={() => {
                  globalDispatch(deleteTask(id));
                  onShowSuccess();
                }}
              >
                {isLoadingDelete && isDelete ? (
                  <div
                    className="spinner-border text-dark"
                    style={{ height: "20px", width: "20px" }}
                    role="status"
                  ></div>
                ) : (
                  "Yes"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
