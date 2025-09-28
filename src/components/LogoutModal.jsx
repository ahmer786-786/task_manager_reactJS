import { useDispatch, useSelector } from "react-redux";
import { logoutToUser } from "../store/authSlice";
import { useLogoutModal } from "../hooks/useLogoutModal";

export const LogoutModal = ({ isLogoutShow, setLogoutNotShow }) => {
  // for dispatching and getting from redux
  const { isLogoutLoading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const {logoutModalRef, hidelogoutModal, logoutModal} = useLogoutModal(isLogoutShow, setLogoutNotShow);

  return (
    <>
      {/* // <!-- Modal --> */}
      <div
        className="modal globalModal logoutModal fade"
        id="logout-Modal"
        tabIndex="-1"
        aria-labelledby="logout-Modal"
        aria-hidden="true"
        ref={logoutModalRef}
      >
        <div className="modal-dialog  modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => hidelogoutModal()}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
              <h1 className="modal-title fs-3 fw-bold mb-3">
                You are about to LogOut
              </h1>
              <p className="card-text mb-3" style={{ fontSize: "16px" }}>
                You can always log on to your task manager and continue from
                where you left off..
              </p>
              <button
                type="button"
                className="logout-btn submit_btn"
                onClick={() => hidelogoutModal()}
              >
                No, This was a Mistake
              </button>
              <button
                type="button"
                className="logout-btn logout-modal-close-btn"
                onClick={() =>
                  dispatch(
                    logoutToUser({
                      setLogoutNotShow,
                      logoutModal,
                      error,
                      isLogoutLoading,
                    })
                  )
                }
              >
                {isLogoutLoading && isLogoutShow ? (
                  <div
                    className="spinner-border text-dark"
                    style={{ height: "20px", width: "20px" }}
                    role="status"
                  ></div>
                ) : (
                  "Yes, Log Me Out"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
