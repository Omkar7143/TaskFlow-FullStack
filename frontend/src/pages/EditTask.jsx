import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

export default function EditTask() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [users, setUsers] = useState([]);

  const [projects, setProjects] = useState([]);

  const [form, setForm] = useState({

    title: "",

    description: "",

    dueDate: "",

    priority: "MEDIUM",

    status: "TODO",

    projectId: "",

    assignedUserId: "",
  });

  // LOAD TASK DATA

  useEffect(() => {

    fetchTask();

    fetchUsers();

    fetchProjects();

  }, []);

  // FETCH TASK

  const fetchTask = async () => {

    try {

      const response = await fetch(
        `http://localhost:8080/api/member/tasks/${id}`
      );

      const data = await response.json();

      console.log("TASK :", data);

      setForm({

        title: data.title || "",

        description: data.description || "",

        dueDate: data.deadline || "",

        priority: data.priority || "MEDIUM",

        status: data.status || "TODO",

        projectId: data.project?.id || "",

        assignedUserId: data.assignedUser?.id || "",
      });

    } catch (error) {

      console.log(error);
    }
  };

  // FETCH USERS

  const fetchUsers = async () => {

    try {

      const response = await fetch(
        "http://localhost:8080/api/users"
      );

      const data = await response.json();

      console.log("USERS :", data);

      setUsers(data);

    } catch (error) {

      console.log(error);
    }
  };

  // FETCH PROJECTS

  const fetchProjects = async () => {

    try {

      const response = await fetch(
        "http://localhost:8080/api/projects"
      );

      const data = await response.json();

      console.log("PROJECTS :", data);

      setProjects(data);

    } catch (error) {

      console.log(error);
    }
  };

  // HANDLE CHANGE

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,
    });
  };

  // UPDATE TASK

  const updateTask = async () => {

    try {

      const requestBody = {

        title: form.title,

        description: form.description,

        dueDate: form.dueDate,

        priority: form.priority,

        status: form.status,

        projectId: Number(form.projectId),

        assignedUserId: Number(form.assignedUserId),
      };

      console.log(
        "UPDATE REQUEST :",
        requestBody
      );

      const response = await fetch(
        `http://localhost:8080/api/member/tasks/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(requestBody),
        }
      );

      if (!response.ok) {

        throw new Error("Update failed");
      }

      const data = await response.json();

      console.log(
        "UPDATED TASK :",
        data
      );

      alert("Task Updated Successfully");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Task Update Failed");
    }
  };

  return (

    <div className="page-center">

      <div className="form-card large-form">

        <h1>Edit Task</h1>

        <p className="form-subtitle">
          Update existing task
        </p>

        {/* TITLE */}

        <div className="form-group">

          <label>Task Title</label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
          />

        </div>

        {/* DESCRIPTION */}

        <div className="form-group">

          <label>Description</label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
          />

        </div>

        {/* DATE */}

        <div className="form-group">

          <label>Due Date</label>

          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />

        </div>

        {/* PRIORITY */}

        <div className="form-group">

          <label>Select Priority</label>

          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >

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

        {/* STATUS */}

        <div className="form-group">

          <label>Status</label>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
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

        </div>

        {/* PROJECT */}

        <div className="form-group">

          <label>Select Project</label>

          <select
            name="projectId"
            value={form.projectId}
            onChange={handleChange}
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

        </div>

        {/* USER */}

        <div className="form-group">

          <label>Assign Employee</label>

          <select
            name="assignedUserId"
            value={form.assignedUserId}
            onChange={handleChange}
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

        </div>

        {/* BUTTON */}

        <button
          className="primary-btn"
          onClick={updateTask}
        >
          Update Task
        </button>

      </div>

    </div>
  );
}