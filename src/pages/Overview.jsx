import { useDispatch, useSelector } from "react-redux";
import { ProfilePicModal } from "../components/ProfilePicModal";
import { format } from "date-fns";
import { useEffect, useMemo } from "react";
import { getTasks } from "../store/tasksSlice";
import { Link } from "react-router-dom";
import { NoTodayTasks } from "../components/NoTodayTasks";

export const Overview = () => {
  const { user } = useSelector((state) => state.auth);
  const { tasks, isLoadingList } = useSelector((state) => state.tasks);

  // for dispatching into redux store
  const dispatch = useDispatch();

  //getting the tasks from database
  useEffect(() => {
    if (tasks.length == 0) {
      dispatch(getTasks());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  // format the today date
  const todayDate = format(Date.now(), "dd/MM/yyyy");

  // filtering the today tasks which is not completed yet
  const todayTasks = useMemo(() => {
    return tasks.filter(
      (task) => task.dueDate === todayDate && task.status !== "completed"
    );
  }, [tasks, todayDate]);

  return (
    <>
      <ProfilePicModal />
      <div className="mt-sm-2 mt-4 mb-sm-2 mb-4 d-flex justify-content-between align-items-center created-task-btn-div">
        <div className="d-flex align-items-center">
          <div className="card overview-info-card">
            <div className="d-sm-block d-none">
              <img src="/pagesImages/hand.png" className="img-fluid" alt="" />
            </div>
            <div className="">
              <div className="card-body">
                <h3 className="card-title">
                  <img
                    src="/pagesImages/hand.png"
                    className="img-fluid d-sm-none d-block"
                    alt=""
                  />
                  HI Faith,
                </h3>
                <p className="card-text">
                  Wecome to Semicolon Task Management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="card welcome-info-card-parent">
          <img
            src="/pagesImages/overviewframe.png"
            className="card-img overlay-img"
            alt="frame"
          />
          <div className="card-img-overlay welcome-info-card">
            <div className="left">
              <div className="left-sub">
                <h3 className="card-title">Motivation to help you work.</h3>
                <button>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
              <a className="submit_btn" type="button">
                {" "}
                Get Started{" "}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid px-0">
        <div className="row">
          {/* <!-- main content chnaging point like task list and view task --> */}

          <div className="col-12 mt-3">
            {!isLoadingList && (
              <>
                {(!user.photoUrl || tasks.length === 0) && (
                  <h6 className="new-portion-heading fw-bold mb-3">
                    Let’s get you started
                  </h6>
                )}
                {!user.photoUrl && (
                  <div className="card overviewlist mb-3">
                    <div className="profle-info-subConatiner overview-profile">
                      <div className="overview-profile-info">
                        <span className="">
                          <img
                            src="/pagesImages/pic.png"
                            className="img-fluid"
                            alt="profile"
                          />
                        </span>
                        <h6 className="card-text mb-0">
                          Hey Faith, Update your Profile Picture
                        </h6>
                      </div>
                      <button
                        className="overview-profile-btn"
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#profilePicModal"
                      >
                        Get Started
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="14"
                          viewBox="0 0 22 14"
                          fill="none"
                        >
                          <path
                            d="M9.64265 7.42082L9.64087 7.00771C9.64087 5.2908 9.74141 3.72554 9.89287 2.70516L10.0255 2.07064C10.0994 1.73458 10.1964 1.35194 10.2976 1.1566C10.6679 0.442078 11.3921 0 12.1672 0H12.2347C12.7399 0.0167064 13.8014 0.46007 13.8014 0.475491C15.5093 1.19214 18.8045 3.35501 20.3263 4.89695L20.7686 5.35988C20.8844 5.48535 21.0145 5.63384 21.0953 5.74959C21.3651 6.10685 21.5 6.54893 21.5 6.991C21.5 7.48449 21.3485 7.94327 21.0622 8.31852L20.6078 8.80888L20.506 8.91353C19.1251 10.4107 15.5195 12.8588 13.6334 13.608L13.3486 13.7172C13.0059 13.84 12.5258 13.9865 12.2347 14C11.8643 14 11.5105 13.9139 11.1732 13.7443C10.7519 13.5065 10.416 13.1313 10.2301 12.6892C10.1118 12.3833 9.92596 11.4645 9.92596 11.4478C9.75561 10.5213 9.65684 9.05938 9.64265 7.42082ZM0.5 6.99949C0.5 6.02152 1.28526 5.2286 2.2538 5.2286L6.56956 5.61028C7.32937 5.61028 7.94536 6.23227 7.94536 6.99949C7.94536 7.76798 7.32937 8.38869 6.56956 8.38869L2.2538 8.77037C1.28526 8.77037 0.5 7.97746 0.5 6.99949Z"
                            fill="#16171D"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
                {tasks.length === 0 && (
                  <div className="card overviewlist mb-3">
                    <div className="profle-info-subConatiner overview-profile">
                      <div className="overview-profile-info">
                        <span className="">
                          <img
                            src="/pagesImages/workspace.png"
                            className="img-fluid"
                            alt="profile"
                          />
                        </span>
                        <h6 className="card-text mb-0">
                          Create your First Task in your Workspace
                        </h6>
                      </div>
                      <Link to="/tasks" className="overview-profile-btn">
                        Get Started
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="14"
                          viewBox="0 0 22 14"
                          fill="none"
                        >
                          <path
                            d="M9.64265 7.42082L9.64087 7.00771C9.64087 5.2908 9.74141 3.72554 9.89287 2.70516L10.0255 2.07064C10.0994 1.73458 10.1964 1.35194 10.2976 1.1566C10.6679 0.442078 11.3921 0 12.1672 0H12.2347C12.7399 0.0167064 13.8014 0.46007 13.8014 0.475491C15.5093 1.19214 18.8045 3.35501 20.3263 4.89695L20.7686 5.35988C20.8844 5.48535 21.0145 5.63384 21.0953 5.74959C21.3651 6.10685 21.5 6.54893 21.5 6.991C21.5 7.48449 21.3485 7.94327 21.0622 8.31852L20.6078 8.80888L20.506 8.91353C19.1251 10.4107 15.5195 12.8588 13.6334 13.608L13.3486 13.7172C13.0059 13.84 12.5258 13.9865 12.2347 14C11.8643 14 11.5105 13.9139 11.1732 13.7443C10.7519 13.5065 10.416 13.1313 10.2301 12.6892C10.1118 12.3833 9.92596 11.4645 9.92596 11.4478C9.75561 10.5213 9.65684 9.05938 9.64265 7.42082ZM0.5 6.99949C0.5 6.02152 1.28526 5.2286 2.2538 5.2286L6.56956 5.61028C7.32937 5.61028 7.94536 6.23227 7.94536 6.99949C7.94536 7.76798 7.32937 8.38869 6.56956 8.38869L2.2538 8.77037C1.28526 8.77037 0.5 7.97746 0.5 6.99949Z"
                            fill="#16171D"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <h6 className="new-portion-heading fw-bold">Tasks For Today</h6>
        <div className="card-tab-content tab-content col-12">
          <div className="tab-pane  fade show active row">
            {isLoadingList ? (
              <div className="d-flex justify-content-center align-items-center mt-4 w-100">
                <div
                  className="spinner-border text-primary"
                  style={{ width: "4rem", height: "4rem" }}
                  role="status"
                ></div>
              </div>
            ) : todayTasks.length > 0 ? (
              todayTasks.map((task) => (
                <div className="col-lg-6 col-md-4 col-sm-6 mb-3" key={task.id}>
                  <div className="card task-card">
                    <div className="card-body">
                      <div className="card-title task-card-title">
                        <h6>T-25</h6>
                        <p className={`task-status task-${task.status}`}>
                          {task.status}
                        </p>
                      </div>
                      <p className="card-text">{task.name}</p>
                      <Link
                        to={`/viewtask/${task.id}`}
                        className="card-view-link"
                      >
                        View Task
                        <span>
                          <img src="/componentsImages/arrow.png" alt="" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <NoTodayTasks />
            )}
          </div>
        </div>
        {/* <!-- end row --> */}
      </div>
    </>
  );
};
