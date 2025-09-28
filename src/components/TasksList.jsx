import { CreateTaskModal } from "../components/CreateTaskModal";
import { Loader } from "./Loader";
import { Link } from "react-router-dom";
import { NoTask } from "../components/NoTask";
import { useTaskList } from "../hooks/useTaskList";
import { NoTodayTasks } from "./NoTodayTasks";

export const TasksList = () => {
  const {
    isCreate,
    setShowfalse,
    tasks,
    setShowTrue,
    isLoadingList,
    // loadCount,
    pendingTasks,
    completedTasks,
    inProgressTasks,
  } = useTaskList();

  return (
    <>
      {/* <!-- bootstrap modal to create task  --> */}
      <CreateTaskModal isCreate={isCreate} setShowfalse={setShowfalse} />
      <div className="mt-sm-5 mt-4 d-flex justify-content-between align-items-center created-task-btn-div">
        <div>
          <h4 className="fw-bold">Tasks</h4>
          <p className="text-muted mb-0">Your tasks in your space.</p>
        </div>
        {tasks.length > 0 && (
          <button
            className="submit_btn"
            id="createTask"
            onClick={() => setShowTrue()}
          >
            Create Task
          </button>
        )}
      </div>

      <div className="container-fluid px-0 mt-4">
        <div className="row">
          {/* <!-- main content chnaging point like task list and view task --> */}

          {!isLoadingList ? (
            tasks.length > 0 ? (
              <>
                <div className="col-12 mb-3 card-tab">
                  <ul className="nav nav-underline pb-2" role="tablist">
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link active"
                        id="tab-all"
                        data-bs-toggle="tab"
                        data-bs-target="#all"
                        type="button"
                        role="tab"
                        aria-controls="all"
                        aria-selected="true"
                      >
                        All
                        <span>{tasks && tasks.length}</span>
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link"
                        id="tab-pending"
                        data-bs-toggle="tab"
                        data-bs-target="#pending"
                        type="button"
                        role="tab"
                        aria-controls="pending"
                        aria-selected="false"
                      >
                        Pending
                        <span>{pendingTasks && pendingTasks.length}</span>
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link"
                        id="tab-completed"
                        data-bs-toggle="tab"
                        data-bs-target="#completed"
                        type="button"
                        role="tab"
                        aria-controls="completed"
                        aria-selected="false"
                      >
                        Completed
                        <span>{completedTasks && completedTasks.length}</span>
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link"
                        id="tab-inprogress"
                        data-bs-toggle="tab"
                        data-bs-target="#inprogress"
                        type="button"
                        role="tab"
                        aria-controls="inprogress"
                        aria-selected="false"
                      >
                        In Progress
                        <span>{inProgressTasks && inProgressTasks.length}</span>
                      </button>
                    </li>
                  </ul>
                </div>
                <div className="card-tab-content tab-content col-12">
                  <div
                    className="tab-pane fade show active row"
                    id="all"
                    role="tabpanel"
                    aria-labelledby="tab-all"
                  >
                    {tasks.length > 0 ? (
                      tasks.map((task) => (
                        <div
                          className="col-lg-6 col-md-4 col-sm-6 mb-3"
                          key={task.id}
                        >
                          <div className="card task-card">
                            <div className="card-body">
                              <div className="card-title task-card-title">
                                <h6>T-25</h6>
                                <p
                                  className={`task-status task-${task.status}`}
                                >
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
                                  <img
                                    src="/componentsImages/arrow.png"
                                    alt=""
                                  />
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

                  <div
                    className="tab-pane fade row"
                    id="pending"
                    role="tabpanel"
                    aria-labelledby="tab-pending"
                  >
                    {pendingTasks.length > 0 ? (
                      pendingTasks.map((task) => (
                        <div
                          className="col-lg-6 col-md-4 col-sm-6 mb-3"
                          key={task.id}
                        >
                          <div className="card task-card">
                            <div className="card-body">
                              <div className="card-title task-card-title">
                                <h6>T-25</h6>
                                <p
                                  className={`task-status task-${task.status}`}
                                >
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
                                  <img
                                    src="/componentsImages/arrow.png"
                                    alt=""
                                  />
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

                  <div
                    className="tab-pane fade row"
                    id="completed"
                    role="tabpanel"
                    aria-labelledby="tab-completed"
                  >
                    {completedTasks.length > 0 ? (
                      completedTasks.map((task) => (
                        <div
                          className="col-lg-6 col-md-4 col-sm-6 mb-3"
                          key={task.id}
                        >
                          <div className="card task-card">
                            <div className="card-body">
                              <div className="card-title task-card-title">
                                <h6>T-25</h6>
                                <p
                                  className={`task-status task-${task.status}`}
                                >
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
                                  <img
                                    src="/componentsImages/arrow.png"
                                    alt=""
                                  />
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
                  <div
                    className="tab-pane fade row"
                    id="inprogress"
                    role="tabpanel"
                    aria-labelledby="tab-inprogress"
                  >
                    {inProgressTasks.length > 0 ? (
                      inProgressTasks.map((task) => (
                        <div
                          className="col-lg-6 col-md-4 col-sm-6 mb-3"
                          key={task.id}
                        >
                          <div className="card task-card">
                            <div className="card-body">
                              <div className="card-title task-card-title">
                                <h6>T-25</h6>
                                <p
                                  className={`task-status task-${task.status}`}
                                >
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
                                  <img
                                    src="/componentsImages/arrow.png"
                                    alt=""
                                  />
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
                </div>{" "}
              </>
            ) : (
              <NoTask setShowTrue={setShowTrue} />
            )
          ) : (
            <Loader />
          )}
        </div>
        {/* <!-- end row --> */}
      </div>
    </>
  );
};
