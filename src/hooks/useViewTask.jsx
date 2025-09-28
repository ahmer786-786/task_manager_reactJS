import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

export const useViewTask = (tasks, isLoadingDelete, error, id) => {
    
  // edit task data
  const [taskData, setTaskData] = useState({});

  // for modal open for edit task
  const [isEdit, setIsEdit] = useState(false);

  // for modal open for delete task
  const [isDelete, setIsDelete] = useState(false);


  const [showSucess, setShowSuccess] = useState(false);

  // to show delete success message
  const onShowSuccess = () =>{
    setShowSuccess(true);
  }

  
// on close of edit modal
  const setShowfalse = () => {
    setIsEdit(false);
  };

  // for getting task accroding to id from params
  const task = useMemo(() => {
    return tasks.find((task) => task.id === id);
  }, [id, tasks]);

  // if data is going to edit
  useEffect(() => {
    if (isEdit && task) {
      const { id, name, priority, dueDate, description } = task;
      setTaskData({ id, name, priority, dueDate, description });
    }
  }, [isEdit, task]);

  // if data is going to delete
  const setDeleteBack = () => {
    setIsDelete(false);
  };


  // succes smessage
  useEffect(() => {
    if (!isLoadingDelete && !error && showSucess  ) {
      toast.success(
        <div
          className="ps-2 pe-4"
          style={{ display: "flex", alignItems: "center" }}
        >
          <span
            className="me-3"
            style={{
              position: "relative",
              height: "40px",
              width: "40px",
              borderRadius: "50%",
              overflow: "hidden",
            }}
          >
            <span
              style={{
                display: "inline-block",
                zIndex: "1",
                opacity: "0.25",
                height: "100%",
                width: "100%",
                backgroundColor: "#FFFFFF",
              }}
            ></span>
            <img
              src="/componentsImages/alert.png"
              alt="alert"
              style={{
                borderRadius: "50%",
                marginRight: "10px",
                width: "20px",
                position: "absolute",
                zIndex: "100",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                opacity: "1",
              }}
            />
          </span>
          <span style={{ fontSize: "14px" }}>Task Deleted successfully!</span>
        </div>,
        {
          style: { backgroundColor: "#00C271", color: "#fff" },
          icon: false, // remove default icon
        },
        {
          position: "top-right",
          // autoClose: 30000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        }
      );
    } else if (error) {
      toast.error("🦄 failed to Delete", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
    
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingDelete, error]);


  return {
    taskData,
    task,
    setShowfalse,
    setDeleteBack,
    isDelete,
    isEdit,
    setIsEdit,
    setIsDelete,
    onShowSuccess
  }
};
