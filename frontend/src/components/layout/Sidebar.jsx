import { NavLink } from "react-router-dom";

import { useTasks } from "../../context/TaskContext";

import "../../styles/sidebar.css";

export default function Sidebar() {

  const { tasks } = useTasks();

  // TOTAL TASKS

  const totalTasks = tasks.length;

  // URGENT TASKS

  const urgentTasks = tasks.filter(
    (task) =>
      task.priority?.toUpperCase() === "URGENT"
  ).length;

  return (

    <div className="sidebar">

      <h2>TASKS</h2>

      {/* MY TASKS */}

      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          isActive ? "active-link" : ""
        }
      >

        <div className="sidebar-link">

          <span>My Tasks</span>

          <span className="count-badge">
            {totalTasks}
          </span>

        </div>

      </NavLink>

      {/* URGENT TASKS */}

      <NavLink
        to="/urgent-tasks"
        className={({ isActive }) =>
          isActive ? "active-link" : ""
        }
      >

        <div className="sidebar-link">

          <span>My Urgent Tasks</span>

          <span className="urgent-badge">
            {urgentTasks}
          </span>

        </div>

      </NavLink>

      {/* ALL TASKS */}

      <NavLink
        to="/all-tasks"
        className={({ isActive }) =>
          isActive ? "active-link" : ""
        }
      >

        <div className="sidebar-link">

          <span>All Tasks</span>

          <span className="count-badge">
            {totalTasks}
          </span>

        </div>

      </NavLink>

      {/* ANALYTICS */}

      <NavLink
        to="/analytics"
        className={({ isActive }) =>
          isActive ? "active-link" : ""
        }
      >

        <div className="sidebar-link">

          <span>Analytics</span>

        </div>

      </NavLink>

    </div>
  );
}