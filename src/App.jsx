import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import { Outlet } from "react-router-dom";
import { RightSidebar } from "./components/RightSidebar";
import { LeftOffcanva } from "./components/LeftOffcanva";
import { LeftSidebar } from "./components/LeftSidebar";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer />
      <main>
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-md-3 d-lg-block d-none">
              {/* <!-- left sidebar --> */}
              <LeftSidebar />
            </div>
            <div className="col-lg-6 col-md-10 main-content-parent">
              {/* offcanva  */}
              <LeftOffcanva />
              {/* <!-- Main Content --> */}
              <main className="flex-grow-1 py-4 main-content">
                <div className="d-flex justify-content-between align-items-center flex-wrap mb-4 top-nav">
                  {/* <!-- offcanvas link --> */}
                  <a
                    className="d-lg-none d-block offcanva-btn"
                    data-bs-toggle="offcanvas"
                    href="#offcanvasExample"
                    role="button"
                    aria-controls="offcanvasExample"
                  >
                    <i className="fa-solid fa-bars fa-2x"></i>
                  </a>

                  <input
                    type="search"
                    className={`form-control search-input`}
                    placeholder="Search your space here..."
                  />

                  {/* <!-- for time calnedar dropdown --> */}
                  <div className="dropdown notification-dropdown">
                    <button
                      className="btn dropdown-toggle top-nav-dropdown-btn p-0"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src="/componentsImages/Notification.png" alt="notify-img" />
                    </button>
                    <ul className="dropdown-menu">
                      <li>
                        <a className="dropdown-item" href="#">
                          Action
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Another action
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Something else here
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <Outlet />
              </main>
            </div>

            <div className="col-lg-3 d-lg-block d-none right-sidebar-parent">
              {/* <!-- right sidebar --> */}
              <RightSidebar />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
