import React from "react";

export const NoTask = ({setShowTrue}) => {
  return (
    <div className="text-center my-5">
      <img src="/componentsImages/notask.png" alt="No Task" className="mb-4 no-task-img" />
      <h5 className="fw-bold">No Tasks Yet</h5>
      <p>
        You have no task created in your workspace yet.
        <br />
        Get productive. Create a Task Now.
      </p>
      <button className="submit_btn" onClick={()=> setShowTrue()}>Create a Task</button>
    </div>
  );
};
