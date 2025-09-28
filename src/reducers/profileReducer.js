export const initialValue = {
  editNameAndEmail: {
    name: "",
    email: "",
    password:""
  },

  editPassword: {
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  },

  formErr: {
    nameErr: "",
    emailErr: "",
    oldPasswordErr: "",
    newPasswordErr: "",
    confirmPasswordErr: "",
  },
};

export const profileReducer = (state, action) => {
  switch (action.type) {
    case "editNameAndEmail":
      return {
        ...state,
        editNameAndEmail: {
          ...state.editNameAndEmail,
          [action.name]: action.value,
        },
      };
    case "editPassword":
      return {
        ...state,
        editPassword: {
          ...state.editPassword,
          [action.name]: action.value,
        },
      };
    case "formErr":
      return {
        ...state,
        formErr: action.value,
      };

    default:
      return initialValue;
  }
};
