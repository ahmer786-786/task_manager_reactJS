import React from "react";
import styles from "../styles/Register.module.css";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export const Register = () => {
    const { isSignupLoading } = useSelector((state) => state.auth);

  const {state, onInputChange, onSubmission} = useAuth();
    
  return (
    <div className={`container-fluid ${styles["auth-container"]}`}>
      <div className={`row justify-content-around ${styles["auth-cont-child"]}`}>
        <div className="col-md-6 d-md-block d-none">
          <div className="position-relative">
            <img
              src="auth/Auth-Background.png"
              alt="background-image"
              className={`${styles["auth-img"]} py-lg-3 py-2`}
            />
            <h1 className={`position-absolute ${styles["form-heading"]}`}>
              Take your productivity to the next level.
            </h1>
            <p className={`${styles["form-footer"]} mb-0`}>
              Copyright 2021 | All Right Reserved
            </p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-10 position-relative">
          <Link to="/login" className={`${styles["login_btn"]}`}> Login </Link>
          <div className={`${styles["singup-right-cont"]} p-0  h-100`}>
            <div className="mb-3 mt-sm-0 mt-3">
              <h2 className="fw-bold">Create an Account</h2>
              <p className="mb-lg-2">It's Simple and Easy!!</p>
            </div>
            <form action="POST" onSubmit={(e)=> onSubmission(e, "signup")}>
              <div className={`${styles["form-group"]}  mb-3`}>
                <label htmlFor="name" className="form-label mb-1">
                  FullName
                </label>
                <input
                  className={`_input ${styles["_input"]}`}
                  autoComplete="off"
                  type="text"
                  id="name"
                  name="name"
                  value={state.signup.name}
                  onChange={(e)=> onInputChange(e, "signup")}
                />
                <p className={`${state.formErr.nameErr ? "d-block" : "d-none" } form_error mb-1`}>{state.formErr.nameErr}</p>
              </div>
              <div className={`${styles["form-group"]}  mb-3`}>
                <label htmlFor="email" className="form-label mb-1">
                  Email Address
                </label>
                <input
                  className={`_input ${styles["_input"]}`}
                  autoComplete="off"
                  type="email"
                  id="email"
                  name="email"
                  value={state.signup.email}
                  onChange={(e)=> onInputChange(e, "signup")}
                />
                <p className={`${state.formErr.emailErr ? "d-block" : "d-none" } form_error mb-1`}>{state.formErr.emailErr}</p>
              </div>

              <div className={`${styles["form-group"]}  mb-3`}>
                <label htmlFor="password" className="form-label mb-1">
                  Enter A Password
                </label>
                <input
                  className={`_input ${styles["_input"]}`}
                  autoComplete="off"
                  type="text"
                  id="password"
                  name="password"
                  value={state.signup.password}
                  onChange={(e)=> onInputChange(e, "signup")}
                />
                <p className={`${state.formErr.passwordErr ? "d-block" : "d-none" } form_error mb-1`}>
                  {state.formErr.passwordErr}
                </p>
              </div>
              <button type="submit" className="submit_btn">
                {isSignupLoading ? (
                  <div
                    className="spinner-border text-light"
                    style={{ height: "20px", width: "20px" }}
                    role="status"
                  ></div>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
