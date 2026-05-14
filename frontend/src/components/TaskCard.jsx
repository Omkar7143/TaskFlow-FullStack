import { updateTask } from "../services/api";

export default function TaskCard({ task }) {
  const token = localStorage.getItem("token");

  const update = async (status) => {
    await updateTask(token, task.id, status);
    window.location.reload();
  };

  return (
    <div className="card">
      <p><b>{task.title}</b></p>
      <p>Status: {task.status}</p>
      <p>Assigned: {task.assignedTo}</p>

      <button onClick={() => update("IN_PROGRESS")}>Start</button>
      <button onClick={() => update("DONE")}>Done</button>
    </div>
  );
}