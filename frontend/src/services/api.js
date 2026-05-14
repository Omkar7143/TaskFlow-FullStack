const BASE_URL = "http://localhost:8080";

// LOGIN

export const loginUser = async (data) => {

  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  return res.text();
};

// SIGNUP

export const signupUser = async (data) => {

  const res = await fetch(`${BASE_URL}/api/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Signup failed");
  }

  return res.text();
};

// GET ALL TASKS

export const getTasks = async () => {

  const res = await fetch(`${BASE_URL}/api/member/tasks`);

  return res.json();
};

// GET TASK BY ID

export const getTaskById = async (id) => {

  const res = await fetch(
    `${BASE_URL}/api/member/tasks/${id}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch task");
  }

  return res.json();
};

// UPDATE TASK STATUS

export const updateTask = async (
  id,
  status
) => {

  const res = await fetch(
    `${BASE_URL}/api/member/tasks/${id}?status=${status}`,
    {
      method: "PUT",
    }
  );

  if (!res.ok) {
    throw new Error("Update failed");
  }

  return res.json();
};

// DELETE TASK

export const deleteTask = async (id) => {

  const res = await fetch(
    `${BASE_URL}/api/member/tasks/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!res.ok) {
    throw new Error("Delete failed");
  }
};

// CREATE PROJECT

export const createProject = async (data) => {

  const res = await fetch(
    `${BASE_URL}/api/admin/projects`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  return res.json();
};

// COMMENT APIs

// GET COMMENTS

export const getComments = async (taskId) => {

  const res = await fetch(
    `${BASE_URL}/api/comments/task/${taskId}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch comments");
  }

  return res.json();
};

// ADD COMMENT

export const addComment = async (
  taskId,
  data
) => {

  const res = await fetch(
    `${BASE_URL}/api/comments/task/${taskId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to add comment");
  }

  return res.json();
};