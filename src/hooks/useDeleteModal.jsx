import { Modal } from "bootstrap";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export const useDeleteModal = (
  isDelete,
  setDeleteBack,
  id,
  error,
  isLoadingDelete,
  tasks
) => {
  const navigate = useNavigate();
  // for open and close of delete modal
  const deleteTaskModal = useRef(null);
  const [deleteModal, setDeleteModal] = useState(null);

  // for getting task accroding to id from params
  const task = useMemo(() => {
    return tasks.find((task) => task.id === id);
  }, [id, tasks]);

  useEffect(() => {
    if (deleteTaskModal.current && !deleteModal) {
      const instance = new Modal(deleteTaskModal.current);
      setDeleteModal(instance);
    }
  }, [isDelete, deleteModal]);

  useEffect(() => {
    if (isDelete) {
      deleteModal.show();
    }
  }, [isDelete, deleteModal]);

  const hideDeleteModal = () => {
    if (!isLoadingDelete && !error && deleteModal) {
      setDeleteBack();
      deleteModal.hide();
    }
  };

  // for closing modal on succesful submission
  useEffect(() => {
    if (!isLoadingDelete && !error && deleteModal && isDelete) {
      hideDeleteModal();
      navigate("/tasks");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingDelete, error]);

  return {
    hideDeleteModal,
    deleteTaskModal,
    task
  };
};
