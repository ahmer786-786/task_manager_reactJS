import { Modal } from "bootstrap";
import { useEffect, useReducer, useRef, useState } from "react";
import { initialValue, profileReducer } from "../reducers/profileReducer";
import { authValidation } from "../validations/authvalidations";
import { useDispatch } from "react-redux";
import { updateNameAndEmail, updatePassword } from "../store/authSlice";

export const useProfileEdit = (
  isShow,
  setProfileNotShow,
  hideNameEmailEdit,
  hidePasswordEdit
) => {
  const profileEditModal = useRef(null);
  const [profileModal, setProfileModal] = useState(null);
  const [state, localDispatch] = useReducer(profileReducer, initialValue);
  const globalDispatch = useDispatch();

  // checking and setiing modal instance
  useEffect(() => {
    if (profileEditModal.current && !profileModal) {
      const instance = new Modal(profileEditModal.current);
      setProfileModal(instance);
    }
  }, [profileEditModal, profileModal]);

  // showing and hiding modal
  useEffect(() => {
    if (profileModal && isShow) {
      profileModal.show();
    }
  }, [isShow, profileModal]);

  const hideProfileModal = () => {
    localDispatch({ type: "reset" });
    profileModal.hide();
    setProfileNotShow();
    hideNameEmailEdit();
    hidePasswordEdit();
  };

  // for updating name and email and password

  const onNameAndEmailAndPasswordChange = (e, formType) => {
    const { name, value } = e.target;
    localDispatch({ type: formType, name, value });
  };

  const onNameAndEmailAndPassowrdSubmit = (e, formType) => {
    e.preventDefault();

    const errors = authValidation(
      formType === "editNameAndEmail"
        ? state.editNameAndEmail
        : state.editPassword
    );

    if (Object.keys(errors).length === 0) {
      if (formType === "editNameAndEmail")
        globalDispatch(updateNameAndEmail(state.editNameAndEmail));
      else globalDispatch(updatePassword(state.editPassword));
    } else {
      localDispatch({ type: "formErr", value: errors });
    }
  };

  return {
    profileEditModal,
    hideProfileModal,
    onNameAndEmailAndPasswordChange,
    onNameAndEmailAndPassowrdSubmit,
    state,
  };
};
