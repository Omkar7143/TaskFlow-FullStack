import "../styles/dashboard.css";

import { useTasks } from "../context/TaskContext";

export default function UrgentTasks() {

  // LIVE TASKS FROM CONTEXT

  const { tasks } = useTasks();

  // FILTER ONLY URGENT TASKS

  const urgentTasks = tasks.filter(
    (task) =>
      task.priority?.toUpperCase() === "URGENT"
  );

  return (

    <div className="dashboard-page">

      {/* HEADER */}

      <div className="dashboard-top">

        <div>

          <h1>My Urgent Tasks</h1>

          <p>
            {urgentTasks.length} urgent tasks
          </p>

        </div>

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

            </tr>

          </thead>

          <tbody>

            {
              urgentTasks.map((task) => (

                <tr key={task.id}>

                  {/* TITLE */}

                  <td>

                    <strong>
                      {task.title}
                    </strong>

                  </td>

                  {/* PROJECT */}

                  <td>

                    {
                      task.project?.name
                    }

                  </td>

                  {/* STATUS */}

                  <td>

                    {task.status}

                  </td>

                  {/* PRIORITY */}

                  <td>

                    {task.priority}

                  </td>

                  {/* ASSIGNEE */}

                  <td>

                    {
                      task.assignedUser?.name
                    }

                  </td>

                  {/* DATE */}

                  <td>

                    {
                      task.deadline
                    }

                  </td>

                </tr>
              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}