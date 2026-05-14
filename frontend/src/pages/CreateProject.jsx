import { useState } from "react";

import "../styles/forms.css";

export default function CreateProject() {

  const token = localStorage.getItem("token");

  const [name, setName] = useState("");

  const createProject = async () => {

    if (!name.trim()) {

      alert("Project name required");
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:8080/api/projects",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name,
            createdBy: "Omkar",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed");
      }

      alert("Project created successfully");

      setName("");

    } catch (err) {

      console.log(err);

      alert("Failed to create project");
    }
  };

  return (

    <div className="page-center">

      <div className="form-card">

        <h1>Create Project</h1>

        <p className="form-subtitle">
          Create a new workspace project
        </p>

        <input
          type="text"
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="primary-btn"
          onClick={createProject}
        >
          Create Project
        </button>

      </div>

    </div>
  );
}