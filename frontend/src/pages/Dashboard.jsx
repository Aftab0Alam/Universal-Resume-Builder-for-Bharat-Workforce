import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/resume`);
        setResumes(res.data.data || []);
      } catch (error) {
        console.error("Error fetching resumes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  const filteredResumes = useMemo(() => {
    if (!search.trim()) return resumes;
    return resumes.filter((resume) =>
      resume.name?.toLowerCase().includes(search.trim().toLowerCase())
    );
  }, [resumes, search]);

  if (loading) {
    return (
      <div className="page text-center">
        <p className="section-meta">Loading resumes...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card card--light">
        <p className="section-meta">Overview</p>
        <h1 className="section-title">My resumes</h1>
        <p className="section-meta">
            {resumes.length
              ? `${resumes.length} total, ${filteredResumes.length} shown`
              : "Create your first resume to get started."}
        </p>

        <div className="grid-two stack-spacing">
          <input
            className="input"
            type="search"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link to="/create" className="btn btn-primary">
            Create New Resume
          </Link>
        </div>
      </div>

      {filteredResumes.length === 0 ? (
        <div className="empty-state card--light stack-spacing">
          <p className="section-title" style={{ fontSize: 20 }}>No resumes found.</p>
          <p className="section-meta">Use the create button to generate your first one.</p>
        </div>
      ) : (
        <ul className="resume-list stack-spacing">
          {filteredResumes.map((r) => (
            <li key={r._id} className="resume-item">
              <div className="resume-item__header">
                <p className="resume-item__name">{r.name}</p>
                <p className="resume-item__meta">
                  Updated {new Date(r.updatedAt).toLocaleString()}
                </p>
              </div>
              <div className="resume-item__actions">
                <Link to={`/profile/${r._id}`} className="btn btn-secondary">
                  View Profile
                </Link>
                <Link to={`/versions/${r._id}`} className="btn btn-ghost">
                  Version History
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
