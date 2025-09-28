import { Modal } from "bootstrap";
import { format, parse } from "date-fns";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

export const useCreateTaskModal = (
  localDispatch,
  isEdit,
  setShowfalse,
  taskData,
  isCreate
) => {
  // form global store
  const { isLoadingCreate, isLoadingUpdate, error } = useSelector(
    (state) => state.tasks
  );

  // for modal showing
  const modalRef = useRef(null);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    if (modalRef.current && !modal) {
      const instance = new Modal(modalRef.current);
      setModal(instance);
    }
  }, [modalRef, modal]);

  useEffect(() => {
    if (isCreate || isEdit) {
      modal.show();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCreate, isEdit]);

  const hideModal = () => {
    setShowfalse();
    localDispatch({ type: "resetErrors" });
    modal.hide();
  };

  // for setting date formate and initail edit data
  useEffect(() => {
    if (
      taskData &&
      Object.keys(taskData).length !== 0 &&
      taskData.dueDate !== ""
    ) {
      const parsedDate = parse(taskData.dueDate, "dd/MM/yyyy", new Date());
      taskData.dueDate = format(parsedDate, "yyyy-MM-dd");
      localDispatch({
        type: "createTaskData",
        value: taskData,
        editData: true,
      });
    }
  }, [taskData, localDispatch]);

  // for closing modal on succesful submission
  useEffect(() => {
    if (!isLoadingCreate && !error && modal) {
      hideModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingCreate, error, modal]);

  useEffect(() => {
    if (!isLoadingUpdate && !error && modal) {
      hideModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingUpdate, error, modal]);

  return {
    modalRef,
    hideModal,
    isLoadingCreate,
    isLoadingUpdate,
  };
};
