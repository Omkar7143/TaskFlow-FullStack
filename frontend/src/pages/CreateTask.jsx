import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import "../styles/forms.css";

import { useTasks } from "../context/TaskContext";

export default function CreateTask() {

  const navigate = useNavigate();

  const { refreshTasks } = useTasks();

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [dueDate, setDueDate] = useState("");

  const [priority, setPriority] = useState("MEDIUM");

  const [projectId, setProjectId] = useState("");

  const [assignedUserId, setAssignedUserId] = useState("");

  const [projects, setProjects] = useState([]);

  const [users, setUsers] = useState([]);

  // LOAD PROJECTS + USERS

  useEffect(() => {

    fetchProjects();

    fetchUsers();

  }, []);

  // FETCH PROJECTS

  const fetchProjects = async () => {

    try {

      const response = await fetch(
        "http://localhost:8080/api/projects"
      );

      const data = await response.json();

      setProjects(data);

      if (data.length > 0) {

        setProjectId(data[0].id);
      }

    } catch (err) {

      console.log(err);
    }
  };

  // FETCH USERS

  const fetchUsers = async () => {

    try {

      const response = await fetch(
        "http://localhost:8080/api/users"
      );

      const data = await response.json();

      setUsers(data);

      if (data.length > 0) {

        setAssignedUserId(data[0].id);
      }

    } catch (err) {

      console.log(err);
    }
  };

  // CREATE TASK

  const handleCreateTask = async () => {

    try {

      const response = await fetch(
        "http://localhost:8080/api/member/tasks",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            title,
            description,
            dueDate,
            priority,
            projectId,
            assignedUserId,
            status: "TODO",
          }),
        }
      );

      if (!response.ok) {

        throw new Error("Task creation failed");
      }

      alert("Task Created Successfully");

      // REFRESH SIDEBAR COUNTS

      refreshTasks();

      navigate("/dashboard");

    } catch (err) {

      console.log(err);

      alert("Failed to create task");
    }
  };

  return (

    <div className="page-center">

      <div className="form-card">

        <h1>Create Task</h1>

        <p className="form-subtitle">
          Create database driven task
        </p>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
        />

        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
        >
          <option value="LOW">LOW</option>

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

        <select
          value={projectId}
          onChange={(e) =>
            setProjectId(e.target.value)
          }
        >
          {
            projects.map((project) => (

              <option
                key={project.id}
                value={project.id}
              >
                {project.name}

              </option>
            ))
          }
        </select>

        <select
          value={assignedUserId}
          onChange={(e) =>
            setAssignedUserId(e.target.value)
          }
        >
          {
            users.map((user) => (

              <option
                key={user.id}
                value={user.id}
              >
                {user.name}

              </option>
            ))
          }
        </select>

        <button
          className="primary-btn"
          onClick={handleCreateTask}
        >
          Create Task
        </button>

      </div>

    </div>
  );
}