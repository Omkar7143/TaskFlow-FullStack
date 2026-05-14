import { useEffect, useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  getTasks,
  deleteTask as deleteTaskApi,
} from "../services/api";

import "../styles/dashboard.css";

// import { useNavigate } from "react-router-dom";

export default function Dashboard() {

 const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const [projectFilter, setProjectFilter] =
    useState("ALL");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [priorityFilter, setPriorityFilter] =
    useState("ALL");

  useEffect(() => {

    loadTasks();

  }, []);

  // LOAD TASKS

  const loadTasks = async () => {

    try {

      const data = await getTasks(token);

      setTasks(data);

    } catch (err) {

      console.log(err);

    }
  };

  // DELETE TASK

  const deleteTask = async (taskId) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this task?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteTaskApi(token, taskId);

      // REMOVE TASK FROM UI

      const updatedTasks = tasks.filter(
        (task) => task.id !== taskId
      );

      setTasks(updatedTasks);

      alert("Task deleted successfully");

    } catch (err) {

      console.log(err);

      alert("Failed to delete task");

    }
  };

  // UNIQUE PROJECTS

  const projects = [

    ...new Set(
      tasks.map(
        (task) => task.project?.name
      )
    ),

  ];

  // PRIORITIES

  const priorities = [

    ...new Set(
      tasks.map(
        (task) => task.priority
      )
    ),

  ];

  // FILTER TASKS

  const filteredTasks = tasks

    .filter((task) =>
      task.title
        ?.toLowerCase()
        .includes(search.toLowerCase())
    )

    .filter((task) =>
      projectFilter === "ALL"
        ? true
        : task.project?.name === projectFilter
    )

    .filter((task) =>
      statusFilter === "ALL"
        ? true
        : task.status === statusFilter
    )

    .filter((task) =>
      priorityFilter === "ALL"
        ? true
        : task.priority === priorityFilter
    );

  return (

    <div className="dashboard-page">

      {/* TOP */}

      <div className="dashboard-top">

        <div>

          <h1>My Tasks</h1>

          <p>
            {filteredTasks.length} tasks
          </p>

        </div>

        <button
          className="add-task-btn"
          onClick={() =>
            navigate("/create-task")
          }
        >
          + Add Task
        </button>

      </div>

      {/* FILTERS */}

      <div className="filter-bar">

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* PROJECT */}

        <select
          value={projectFilter}
          onChange={(e) =>
            setProjectFilter(e.target.value)
          }
        >

          <option value="ALL">
            All Projects
          </option>

          {projects.map((project, index) => (

            <option
              key={index}
              value={project}
            >
              {project}
            </option>

          ))}

        </select>

        {/* STATUS */}

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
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

          <option value="UNDER_REVIEW">
            UNDER_REVIEW
          </option>

          <option value="DONE">
            DONE
          </option>

        </select>

        {/* PRIORITY */}

        <select
          value={priorityFilter}
          onChange={(e) =>
            setPriorityFilter(e.target.value)
          }
        >

          <option value="ALL">
            All Priorities
          </option>

          {priorities.map((priority, index) => (

            <option
              key={index}
              value={priority}
            >
              {priority}
            </option>

          ))}

        </select>

        {/* CLEAR */}

        <button
          className="clear-btn"
          onClick={() => {

            setSearch("");

            setProjectFilter("ALL");

            setStatusFilter("ALL");

            setPriorityFilter("ALL");

          }}
        >
          Clear Filters
        </button>

      </div>

      {/* TABLE */}

      <div className="task-table-container">

        <table className="task-table">

          <thead>

            <tr>

              <th>TASK NAME</th>

              <th>PROJECT</th>

              <th>STATUS</th>

              <th>PRIORITY</th>

              <th>ASSIGNEE</th>

              <th>DUE DATE</th>

              <th>ACTIONS</th>

            </tr>

          </thead>

          <tbody>

            {filteredTasks.map((task) => (

              <tr key={task.id}>

                {/* TASK NAME */}

                <td>

                  <div className="task-name-cell">

                    <Link
                      to={`/task/${task.id}`}
                      className="task-link"
                    >
                      {task.title}
                    </Link>

                    <p>
                      Task ID : {task.id}
                    </p>

                  </div>

                </td>

                {/* PROJECT */}

                <td>

                  {task.project?.name}

                </td>

                {/* STATUS */}

                <td>

                  <select
                    className="status-dropdown"
                    value={task.status}
                    onChange={async (e) => {

                      try {

                        await fetch(
                          `http://localhost:8080/api/member/tasks/${task.id}?status=${e.target.value}`,
                          {
                            method: "PUT",
                            headers: {
                              Authorization: `Bearer ${token}`,
                            },
                          }
                        );

                        loadTasks();

                      } catch (err) {

                        console.log(err);

                        alert("Failed to update status");
                      }
                    }}
                  >

                    <option value="TODO">
                      TODO
                    </option>

                    <option value="IN_PROGRESS">
                      IN_PROGRESS
                    </option>

                    <option value="UNDER_REVIEW">
                      UNDER_REVIEW
                    </option>

                    <option value="DONE">
                      DONE
                    </option>

                  </select>

                </td>

                {/* PRIORITY */}

                <td>

                  <div className="priority-badge">

                    {task.priority}

                  </div>

                </td>

                {/* ASSIGNEE */}

                <td>

                  <div className="assignee-name">

                    {
                      task.assignedUser?.name
                    }

                  </div>

                </td>

                {/* DUE DATE */}

                <td>

                  {task.deadline}

                </td>

                {/* ACTIONS */}

                <td>

                  <div className="action-buttons">

                    {/* EDIT */}

                    <button
                      onClick={() =>
                        navigate(`/edit-task/${task.id}`)
                      }
                    >
                      ✏️
                    </button>

                    {/* DELETE */}

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteTask(task.id)
                      }
                    >
                      🗑️
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}