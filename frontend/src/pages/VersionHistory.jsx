import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { API_URL } from "../config";

const VersionHistory = () => {
  const { resumeId } = useParams();
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);

  // Fetch versions
  useEffect(() => {
    if (!resumeId) return;
    const fetchVersions = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/resume/${resumeId}/versions`);
        setVersions(res.data.data || []);
        if (res.data.data?.length) setSelectedVersion(res.data.data[0]);
      } catch (error) {
        console.error("Error fetching versions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVersions();
  }, [resumeId]);

  // Fetch comments for selected version
  useEffect(() => {
    if (!selectedVersion) return;

    const fetchComments = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/comments/${selectedVersion._id}`);
        setComments(res.data.data || []);
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
    };

    fetchComments();
  }, [selectedVersion]);

  const handleAddComment = async () => {
    if (!newComment.trim() || !selectedVersion) return;
    try {
      setCommentLoading(true);
      const res = await axios.post(`${API_URL}/api/comments/${selectedVersion._id}`, {
        text: newComment.trim(),
      });
      setComments((prev) => [res.data.data, ...prev]);
      setNewComment("");
    } catch (error) {
      console.error("Error adding comment:", error);
    } finally {
      setCommentLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page text-center">
        <p className="section-meta">Loading versions...</p>
      </div>
    );
  }
  if (!versions.length) {
    return (
      <div className="page text-center">
        <p className="section-meta">No versions available for this resume.</p>
      </div>
    );
  }

  return (
    <div className="page space-y-6">
      <div className="card card--light">
        <p className="section-meta">Version history</p>
        <h1 className="section-title">Track every iteration</h1>
        <p className="section-meta">
          {versions.length} version{versions.length > 1 ? "s" : ""} captured for this resume.
        </p>
      </div>

      <div className="version-grid">
        <aside className="card card--light">
          {versions.map((v) => (
            <button
              key={v._id}
              className={`version-button ${
                selectedVersion?._id === v._id ? "version-button--active" : ""
              }`}
              onClick={() => setSelectedVersion(v)}
            >
              <span className="font-medium">Version {v.versionNumber}</span>
              <span className="section-meta">{new Date(v.createdAt).toLocaleString()}</span>
            </button>
          ))}
        </aside>

        {selectedVersion && (
          <div className="space-y-4">
            <section className="card card--light space-y-3">
              <div className="resume-item__actions" style={{ justifyContent: "space-between" }}>
                <h2 className="section-title" style={{ fontSize: 24 }}>
                  {selectedVersion.data.name}
                </h2>
                {selectedVersion.data.pdfURL && (
                  <a
                    href={
                      selectedVersion.data.pdfURL.startsWith("http")
                        ? selectedVersion.data.pdfURL
                        : `${API_URL}${selectedVersion.data.pdfURL}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-link"
                  >
                    Download PDF
                  </a>
                )}
              </div>
              <div className="grid-two">
                <div className="preview-item">
                  <span className="preview-item__label">Email</span>
                  <span className="preview-item__value">{selectedVersion.data.email}</span>
                  <span className="preview-item__label">Phone</span>
                  <span className="preview-item__value">{selectedVersion.data.phone}</span>
                  <span className="preview-item__label">Skills</span>
                  <span className="preview-item__value">{selectedVersion.data.skills}</span>
                </div>
                <div className="preview-item">
                  <span className="preview-item__label">Experience</span>
                  <span className="preview-item__value">{selectedVersion.data.experience}</span>
                  <span className="preview-item__label">Education</span>
                  <span className="preview-item__value">{selectedVersion.data.education}</span>
                  {selectedVersion.data.photo && (
                    <img
                      src={
                        selectedVersion.data.photo.startsWith("http")
                          ? selectedVersion.data.photo
                          : `${API_URL}${selectedVersion.data.photo}`
                      }
                      alt="Version avatar"
                      className="avatar"
                      style={{ marginTop: 16 }}
                    />
                  )}
                </div>
              </div>
            </section>

            <section className="card card--light">
              <div className="resume-item__actions" style={{ justifyContent: "space-between" }}>
                <h3 className="section-title" style={{ fontSize: 22 }}>
                  Comments
                </h3>
                <span className="section-meta">{comments.length} total</span>
              </div>

              <ul className="comment-list">
                {comments.length ? (
                  comments.map((c) => (
                    <li key={c._id} className="comment-card">
                      <p className="comment-card__meta">
                        {c.createdBy} • {new Date(c.createdAt).toLocaleString()}
                      </p>
                      <p className="comment-card__text">{c.text}</p>
                    </li>
                  ))
                ) : (
                  <li className="section-meta">No comments yet.</li>
                )}
              </ul>

              <div className="comment-form stack-spacing">
                <input
                  type="text"
                  className="input"
                  placeholder="Add a comment"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <button
                  className="btn btn-primary"
                  onClick={handleAddComment}
                  disabled={commentLoading}
                >
                  {commentLoading ? "Posting..." : "Add"}
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default VersionHistory;
