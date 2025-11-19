import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { API_URL } from "../config";

const buildAssetUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_URL}${path}`;
};

const stringifyList = (value, delimiter = ",") =>
  value
    ? value
        .split(delimiter)
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

const Profile = () => {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResume = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/resume/${id}`);
        setResume(res.data.data);
      } catch (error) {
        console.error("Error fetching resume:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, [id]);

  if (loading) {
    return (
      <div className="page text-center">
        <p className="section-meta">Loading...</p>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="page text-center">
        <p className="section-meta">Resume not found.</p>
      </div>
    );
  }

  const skillList = stringifyList(resume.skills);
  const experienceList = stringifyList(resume.experience, "\n");
  const educationList = stringifyList(resume.education, "\n");

  return (
    <div className="page">
      <article className="resume-shell">
        <header className="resume-header">
          <div className="resume-header__info">
            <h1>{resume.name}</h1>
            <p className="resume-header__subtitle">{resume.title || "Software Engineer"}</p>
            <div className="resume-header__meta">
              <span>{resume.email || "Email not provided"}</span>
              <span>{resume.phone || "Phone not provided"}</span>
              <span>{resume.location || "Available for relocation"}</span>
            </div>
          </div>
          {buildAssetUrl(resume.photo) ? (
            <img src={buildAssetUrl(resume.photo)} alt={resume.name} className="resume-avatar" />
          ) : (
            <div className="resume-avatar resume-avatar--placeholder">
              {resume.name?.[0] || "?"}
            </div>
          )}
        </header>

        <section className="resume-intro">
          <div className="resume-intro__text">
            <h2>Professional Summary</h2>
            <p>
              {resume.summary ||
                "Detail-oriented developer with hands-on experience delivering scalable web applications, crafting delightful UI, and collaborating closely with teams to ship features at speed."}
            </p>
          </div>
          <div className="resume-intro__links">
            {resume.pdfURL && (
              <a
                href={buildAssetUrl(resume.pdfURL)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Download PDF
              </a>
            )}
            {resume.qrCodeURL && (
              <div className="qr-wrapper">
                <img src={buildAssetUrl(resume.qrCodeURL)} alt="QR Code" width={110} />
                <span>Scan to view profile</span>
              </div>
            )}
          </div>
        </section>

        <section className="resume-section">
          <div className="resume-section__title">Skills</div>
          <div className="resume-chip-grid">
            {skillList.length
              ? skillList.map((skill) => (
                  <span key={skill} className="resume-chip">
                    {skill}
                  </span>
                ))
              : "Add skills from the dashboard to showcase your strengths."}
          </div>
        </section>

        <section className="resume-section">
          <div className="resume-section__title">Experience</div>
          <div className="resume-list">
            {experienceList.length ? (
              experienceList.map((line, idx) => (
                <div key={idx} className="resume-list__item">
                  <span>{line}</span>
                </div>
              ))
            ) : (
              <p className="section-meta">
                No experience entries yet. Update the resume to highlight your work.
              </p>
            )}
          </div>
        </section>

        <section className="resume-section">
          <div className="resume-section__title">Education</div>
          <div className="resume-list">
            {educationList.length ? (
              educationList.map((line, idx) => (
                <div key={idx} className="resume-list__item">
                  <span>{line}</span>
                </div>
              ))
            ) : (
              <p className="section-meta">Provide your education background to complete the resume.</p>
            )}
          </div>
        </section>
      </article>
    </div>
  );
};

export default Profile;
