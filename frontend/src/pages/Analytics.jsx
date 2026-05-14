import { useEffect, useState } from "react";
import { getTasks } from "../services/api";
import "../styles/analytics.css";

export default function Analytics() {

  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const [projectFilter, setProjectFilter] = useState("ALL");

  const [statusFilter, setStatusFilter] = useState("ALL");

  const [priorityFilter, setPriorityFilter] = useState("ALL");

  const [viewMode, setViewMode] = useState("INDIVIDUAL");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {

    try {

      const data = await getTasks(token);

      const updatedTasks = data.map((task, index) => ({
        ...task,

        project:
          index % 2 === 0
            ? "Ethara AI"
            : "CRM",

        priority:
          index % 4 === 0
            ? "LOW"
            : index % 4 === 1
            ? "MEDIUM"
            : index % 4 === 2
            ? "HIGH"
            : "URGENT",

        dueDate: "6 May 2026",

      }));

      setTasks(updatedTasks);

    } catch (err) {
      console.log(err);
    }
  };

  // ANALYTICS COUNTS

  const openTasks = tasks.filter(
    (task) =>
      task.status !== "DONE"
  ).length;

  const completedTasks = tasks.filter(
    (task) =>
      task.status === "DONE"
  ).length;

  const urgentOpen = tasks.filter(
    (task) =>
      task.priority === "URGENT" &&
      task.status !== "DONE"
  ).length;

  const overdueTasks = 5;

  return (

    <div className="analytics-page">

      {/* TOP */}
      <div className="analytics-top">

        <div>
          <h1>Analytics</h1>
          <p>{tasks.length} tasks</p>
        </div>

        <button className="add-task-btn">
          + Add Task
        </button>

      </div>

      {/* FILTER BAR */}
      <div className="filter-bar">

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={projectFilter}
          onChange={(e) => setProjectFilter(e.target.value)}
        >
          <option value="ALL">
            All Projects
          </option>

          <option value="Ethara AI">
            Ethara AI
          </option>

          <option value="CRM">
            CRM
          </option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">
            Status
          </option>

          <option value="TODO">
            TODO
          </option>

          <option value="IN_PROGRESS">
            IN_PROGRESS
          </option>

          <option value="DONE">
            DONE
          </option>

          <option value="TO_REVIEW">
            TO_REVIEW
          </option>

        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="ALL">
            All Priorities
          </option>

          <option value="LOW">
            LOW
          </option>

          <option value="MEDIUM">
            MEDIUM
          </option>

          <option value="HIGH">
            HIGH
          </option>

          <option value="URGENT">
            URGENT
          </option>

        </select>

      </div>

      {/* VIEW MODES */}
      <div className="analytics-tabs">

        <button
          className={
            viewMode === "INDIVIDUAL"
              ? "active-tab"
              : ""
          }
          onClick={() => setViewMode("INDIVIDUAL")}
        >
          Individual
        </button>

        <button
          className={
            viewMode === "TEAM"
              ? "active-tab"
              : ""
          }
          onClick={() => setViewMode("TEAM")}
        >
          All Team
        </button>

        <select>
          <option>
            Omkar Jadhav
          </option>

          <option>
            Admin
          </option>

          <option>
            Team Member
          </option>
        </select>

      </div>

      {/* STATS */}
      <div className="analytics-cards">

        <div className="analytics-card">
          <h4>Open Tasks</h4>
          <h1>{openTasks}</h1>
        </div>

        <div className="analytics-card green">
          <h4>Completed</h4>
          <h1>{completedTasks}</h1>
        </div>

        <div className="analytics-card red">
          <h4>Urgent Open</h4>
          <h1>{urgentOpen}</h1>
        </div>

        <div className="analytics-card red">
          <h4>Overdue</h4>
          <h1>{overdueTasks}</h1>
        </div>

      </div>

      {/* GRAPH */}
      <div className="graph-container">

        <h3>
          Opened vs Closed — Last 6 Months
        </h3>

        <div className="graph-placeholder">

          <div className="graph-bar">
            <span>Jan</span>
          </div>

          <div className="graph-bar">
            <span>Feb</span>
          </div>

          <div className="graph-bar">
            <span>Mar</span>
          </div>

          <div className="graph-bar">
            <span>Apr</span>
          </div>

          <div className="graph-bar">
            <span>May</span>
          </div>

          <div className="graph-bar">
            <span>Jun</span>
          </div>

        </div>

      </div>

    </div>
  );
}