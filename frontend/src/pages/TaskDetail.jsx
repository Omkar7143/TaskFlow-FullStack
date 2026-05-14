import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  getTaskById,
  getComments,
  addComment,
} from "../services/api";

import "../styles/taskdetail.css";

export default function TaskDetail() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [task, setTask] = useState(null);

  const [comments, setComments] = useState([]);

  const [newComment, setNewComment] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  // LOAD TASK + COMMENTS

  useEffect(() => {

    fetchTask();

    fetchComments();

  }, [id]);

  // FETCH TASK

  const fetchTask = async () => {

    try {

      const data =
        await getTaskById(id);

      setTask(data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);
    }
  };

  // FETCH COMMENTS

  const fetchComments = async () => {

    try {

      const data =
        await getComments(id);

      setComments(data);

    } catch (err) {

      console.log(err);
    }
  };

  // ADD COMMENT

  const handleAddComment = async () => {

    if (!newComment.trim()) {
      return;
    }

    try {

      await addComment(id, {
        userId: 1,
        message: newComment,
      });

      setNewComment("");

      fetchComments();

    } catch (err) {

      console.log(err);

      alert("Failed to add comment");
    }
  };

  // FORMAT DATE

  const formatDate = (date) => {

    if (!date) return "N/A";

    return new Date(date)
      .toLocaleDateString();
  };

  // FORMAT TIME

  const formatTime = (date) => {

    if (!date) return "";

    return new Date(date)
      .toLocaleString();
  };

  // LOADING

  if (loading) {

    return <h2>Loading...</h2>;
  }

  // NO TASK

  if (!task) {

    return <h2>Task not found</h2>;
  }

  return (

    <div className="task-detail-page">

      <div className="task-detail-wrapper">

        {/* BACK BUTTON */}

        <button
          className="back-btn"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          ← Back To Tasks
        </button>

        {/* MAIN CARD */}

        <div className="task-detail-card">

          {/* HEADER */}

          <div className="task-header">

            <div>

              <h1>{task.title}</h1>

              <p>

                Created Task #

                <strong>
                  {task.id}
                </strong>

              </p>

            </div>

            <button
              className="edit-btn"
            >
              Edit
            </button>

          </div>

          {/* INFO GRID */}

          <div className="task-info-grid">

            <div className="info-box">

              <span>Status</span>

              <h4>
                {task.status}
              </h4>

            </div>

            <div className="info-box">

              <span>Priority</span>

              <h4>
                {task.priority}
              </h4>

            </div>

            <div className="info-box">

              <span>Project</span>

              <h4>

                {task.project?.name ||
                  "N/A"}

              </h4>

            </div>

            <div className="info-box">

              <span>Due Date</span>

              <h4>

                {formatDate(
                  task.deadline
                )}

              </h4>

            </div>

            <div className="info-box">

              <span>
                Assigned To
              </span>

              <h4>

                {task.assignedUser
                  ?.name || "N/A"}

              </h4>

            </div>

          </div>

          {/* DESCRIPTION */}

          <div className="description-section">

            <h3>Description</h3>

            <p>
              {task.description}
            </p>

          </div>

          {/* ATTACHMENTS */}

          <div className="attachments-section">

            <h3>Attachments</h3>

            <p>
              No Attachments
            </p>

          </div>

          {/* COMMENTS */}

          <div className="comments-section">

            <h3>Comments</h3>

            {/* COMMENT LIST */}

            <div className="comments-list">

              {comments.length === 0 ? (

                <p>
                  No comments yet
                </p>

              ) : (

                comments.map((comment) => (

                  <div
                    key={comment.id}
                    className="comment-card"
                  >

                    <div className="comment-top">

                      <strong>

                        {comment.user
                          ?.name || "User"}

                      </strong>

                      <span>

                        {formatTime(
                          comment.createdAt
                        )}

                      </span>

                    </div>

                    <p>
                      {comment.message}
                    </p>

                  </div>
                ))
              )}

            </div>

            {/* ADD COMMENT */}

            <div className="comment-input-box">

              <textarea
                placeholder="Write comment..."
                value={newComment}
                onChange={(e) =>
                  setNewComment(
                    e.target.value
                  )
                }
              />

              <button
                onClick={
                  handleAddComment
                }
              >
                Publish Comment
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}