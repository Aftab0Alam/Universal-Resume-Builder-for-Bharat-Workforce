import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../config";

const Comments = ({ versionId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchComments = async () => {
    if (!versionId) return;
    const res = await axios.get(`${API_URL}/api/comments/${versionId}`);
    setComments(res.data.data || []);
  };

  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [versionId]);

  const handleAdd = async () => {
    if (!newComment.trim() || !versionId) return;
    try {
      setLoading(true);
      await axios.post(`${API_URL}/api/comments/${versionId}`, {
        text: newComment.trim(),
        createdBy: "Mentor",
      });
      setNewComment("");
      await fetchComments();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card card--light stack-spacing" style={{ maxWidth: 560, margin: "0 auto" }}>
      <h3 className="section-title" style={{ fontSize: 20 }}>
        Comments
      </h3>

      <div className="comment-list" style={{ maxHeight: 260, overflowY: "auto" }}>
        {comments.map((c) => (
          <div key={c._id} className="comment-card">
            <p className="comment-card__meta">
              {c.createdBy}: {new Date(c.createdAt).toLocaleString()}
            </p>
            <p className="comment-card__text">{c.text}</p>
          </div>
        ))}
        {!comments.length && <p className="section-meta text-center">No comments yet.</p>}
      </div>

      <div className="comment-form">
        <input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="input"
        />
        <button onClick={handleAdd} disabled={loading} className="btn btn-primary">
          {loading ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
};

export default Comments;
