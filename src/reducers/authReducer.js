export const initialValue = {
  signup: {
    name: "",
    email: "",
    password: "",
  },
  login: {
    email: "",
    password: "",
  },
  formErr: {
    nameErr: "",
    emailErr: "",
    passwordErr: "",
  },
};

export const reducer = (state, action) => {
  switch (action.type) {
    case "signup":
      return {
        ...state,
        signup: {
          ...state.signup,
          [action.name]: action.value,
        },
      };

    case "login":
      return {
        ...state,
        login: {
          ...state.login,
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
