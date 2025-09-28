import { useEffect, useReducer } from "react";
import { initialValue, reducer } from "../reducers/authReducer";
import { authValidation } from "../validations/authvalidations";
import { useDispatch, useSelector } from "react-redux";
import { loginToUserAcc, registerUserAcc } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
export const useAuth = () => {
  // for use reducer
  const [state, dispatch] = useReducer(reducer, initialValue);

  // for dispatching to store
  const reduxDispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  
  // for navigation
  const navigate = useNavigate();

  // for input change
  const onInputChange = (e, formType) => {
    const { name, value } = e.target;
    dispatch({ type: formType, name, value });
  };

  // for form submisssion
  const onSubmission = (e, formType) => {
    e.preventDefault();

    const errors = authValidation(
      formType === "login" ? state.login : state.signup
    );

    if (Object.keys(errors).length === 0) {
      if (formType == "signup") {
        reduxDispatch(registerUserAcc(state.signup));
      } else {
        reduxDispatch(loginToUserAcc(state.login));
      }
    } else {
      dispatch({ type: "formErr", value: errors });
    }
  };

  // for maintaing user on relaod
  useEffect(() => {    
    if (user) {      
      navigate("/");
    }
  }, [user, navigate]);

  return {
    onInputChange,
    onSubmission,
    state,
  };
};
