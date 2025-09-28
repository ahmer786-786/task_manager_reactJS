import { useSelector } from "react-redux";
import { useProfileEdit } from "../hooks/useProfileEdit";

export const ProfileEditModal = (
  // getting prop from setting.jsx page
  {
    isShow,
    setProfileNotShow,
    isNameEmail,
    isPassword,
    hideNameEmailEdit,
    hidePasswordEdit,
  }
) => {
  const { isUpdatingNameAndEmail, isUpdatingPassword } = useSelector(
    (state) => state.auth
  );
  const {
    profileEditModal,
    hideProfileModal,
    onNameAndEmailAndPasswordChange,
    onNameAndEmailAndPassowrdSubmit,
    state,
  } = useProfileEdit(
    isShow,
    setProfileNotShow,
    hideNameEmailEdit,
    hidePasswordEdit
  );

  return (
    //  Profile Edit Modal
    <div
      className="modal profileEditModal globalModal fade"
      id="staticBackdrop"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex="-1"
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
      ref={profileEditModal}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => hideProfileModal()}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <h3 className="modal-title" id="staticBackdropLabel">
              {isNameEmail ? "Edit Profile" : "Edit Password"}
            </h3>

            <div className="modal-content-container mt-3">
              {isNameEmail && (
                <form
                  action="POST"
                  onSubmit={(e) =>
                    onNameAndEmailAndPassowrdSubmit(e, "editNameAndEmail")
                  }
                >
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Fullname
                    </label>
                    <input
                      type="text"
                      className="_input"
                      autoComplete="off"
                      onChange={(e) =>
                        onNameAndEmailAndPasswordChange(e, "editNameAndEmail")
                      }
                      name="name"
                      id="name"
                      value={state.editNameAndEmail.name}
                    />
                    <p
                      className={`${
                        state.formErr.nameErr ? "d-block" : "d-none"
                      } form_error mb-1`}
                    >
                      {state.formErr.nameErr}
                    </p>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="_input"
                      autoComplete="off"
                      onChange={(e) =>
                        onNameAndEmailAndPasswordChange(e, "editNameAndEmail")
                      }
                      name="email"
                      value={state.editNameAndEmail.email}
                      id="email"
                    />
                    <p
                      className={`${
                        state.formErr.emailErr ? "d-block" : "d-none"
                      } form_error mb-1`}
                    >
                      {state.formErr.emailErr}
                    </p>
                  </div>
                   <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="_input"
                      autoComplete="off"
                      onChange={(e) =>
                        onNameAndEmailAndPasswordChange(e, "editNameAndEmail")
                      }
                      name="password"
                      value={state.editPassword.password}
                      id="password"
                    />
                    <p
                      className={`${
                        state.formErr.passwordErr ? "d-block" : "d-none"
                      } form_error mb-1`}
                    >
                      {state.formErr.passwordErr}
                    </p>
                  </div>
                  <button
                    type="Submit"
                    className="submit_btn profile-save-btn px-5"
                  >
                    {isUpdatingNameAndEmail ? (
                      <div
                        className="spinner-border text-light"
                        style={{ height: "20px", width: "20px" }}
                        role="status"
                      ></div>
                    ) : (
                      "Save"
                    )}
                  </button>
                </form>
              )}

              {isPassword && (
                <form
                  action="POST"
                  onSubmit={(e) =>
                    onNameAndEmailAndPassowrdSubmit(e, "editPassword")
                  }
                >
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Old Password
                    </label>
                    <input
                      type="password"
                      className="_input"
                      autoComplete="off"
                      onChange={(e) =>
                        onNameAndEmailAndPasswordChange(e, "editPassword")
                      }
                      name="oldPassword"
                      value={state.editPassword.oldPassword}
                      id="oldPassword"
                    />
                    <p
                      className={`${
                        state.formErr.oldPasswordErr ? "d-block" : "d-none"
                      } form_error mb-1`}
                    >
                      {state.formErr.oldPasswordErr}
                    </p>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="_input"
                      autoComplete="off"
                      onChange={(e) =>
                        onNameAndEmailAndPasswordChange(e, "editPassword")
                      }
                      value={state.editPassword.newPassword}
                      name="newPassword"
                      id="newPassword"
                    />
                    <p
                      className={`${
                        state.formErr.newPasswordErr ? "d-block" : "d-none"
                      } form_error mb-1`}
                    >
                      {state.formErr.newPasswordErr}
                    </p>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="_input"
                      autoComplete="off"
                      onChange={(e) =>
                        onNameAndEmailAndPasswordChange(e, "editPassword")
                      }
                      name="confirmPassword"
                      value={state.editPassword.confirmPassword}
                      id="confirmPassword"
                    />
                    <p
                      className={`${
                        state.formErr.confirmPasswordErr ? "d-block" : "d-none"
                      } form_error mb-1`}
                    >
                      {state.formErr.confirmPasswordErr}
                    </p>
                    <p
                      className={`${
                        state.formErr.compareErr ? "d-block" : "d-none"
                      } form_error mb-1`}
                    >
                      {state.formErr.compareErr}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="submit_btn profile-save-btn px-5"
                  >
                    {isUpdatingPassword ? (
                      <div
                        className="spinner-border text-light"
                        style={{ height: "20px", width: "20px" }}
                        role="status"
                      ></div>
                    ) : (
                      " Update Passowrd"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
