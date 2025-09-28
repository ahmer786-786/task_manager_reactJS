import { useSelector } from "react-redux";
import { useCalendar } from "../hooks/useCalendar";
import { Link } from "react-router-dom";

export const RightSidebar = () => {
  const { dates, header, onClickNav } = useCalendar();

  // from redux
  const { user } = useSelector((state) => state.auth);
  return (
    <aside className="right-sidebar">
      <div className="card pt-4">
        <img src={user && user.photoUrl ? user.photoUrl : "/componentsImages/black.jpg"} alt="profile-image" />

        <div className="card-body">
          <h6 className="card-title mb-0 fw-bold">{user && user.name}</h6>
          <p className="card-text mb-2">{user && user.email}</p>
          <Link to="/" className="submit_btn">
            My Profile
          </Link>
        </div>
      </div>

      <div className="tab-container">
        <div className="calendar">
          <div className="cal-head">
            <button id="prev" onClick={() => onClickNav("prev")}></button>
            <h3 className="title" ref={header}>
              Month
            </h3>
            <button id="next" onClick={() => onClickNav("next")}></button>
          </div>
          <div className="cal-body">
            <ul className="days">
              <li>Sun</li>
              <li>Mon</li>
              <li>Tue</li>
              <li>Wed</li>
              <li>Thu</li>
              <li>Fri</li>
              <li>Sat</li>
            </ul>
            <ul className="dates" ref={dates}>
              <li className="old">
                <span>30</span>
              </li>
              <li className="old">
                <span>31</span>
              </li>
              <li>
                <span>1</span>
              </li>
              <li>
                <span>2</span>
              </li>
              <li>
                <span>3</span>
              </li>
              <li>
                <span>4</span>
              </li>
              <li>
                <span>5</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
};
