import React, { useState } from "react";
import axios from "axios";
import VoiceInput from "../components/VoiceInput";
import { API_URL } from "../config";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  skills: "",
  experience: "",
  education: "",
  photo: null,
};

const CreateResume = () => {
  const [form, setForm] = useState(initialForm);
  const [pdfLink, setPdfLink] = useState("");
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== "") formData.append(key, value);
      });

      const res = await axios.post(`${API_URL}/api/resume/create`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setToast("Resume Created Successfully!");
        setPdfLink(`${API_URL}${res.data.data.pdfURL}`);
        setForm({ ...initialForm });
        setTimeout(() => setToast(""), 3000);
      } else {
        alert(res.data.message || "Error creating resume");
      }
    } catch (error) {
      console.error("Error creating resume:", error.response || error.message);
      alert("Error creating resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      {toast && <div className="toast">{toast}</div>}

      <div className="grid-two">
        <form onSubmit={handleSubmit} className="card form-card">
          <h1 className="section-title">Create your resume</h1>
          <p className="section-meta">Tell us about yourself and generate a polished PDF instantly.</p>

          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Full name
            </label>
            <input
              id="name"
              className="input"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid-two">
            <div className="form-group">
              <label className="form-label" htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                className="input"
                name="phone"
                placeholder="+1 555 0123"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                className="input"
                name="email"
                type="email"
                placeholder="name@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <div className="form-label-row">
              <label className="form-label" htmlFor="skills">
                Skills
              </label>
              <small className="section-meta">Use commas or dictate</small>
              <VoiceInput
                onResult={(text) =>
                  setForm((prev) => ({
                    ...prev,
                    skills: prev.skills ? `${prev.skills}, ${text}` : text,
                  }))
                }
              />
            </div>
            <textarea
              id="skills"
              className="textarea"
              name="skills"
              placeholder="React, Node.js, MongoDB"
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <div className="form-label-row">
              <label className="form-label" htmlFor="experience">
                Experience
              </label>
              <small className="section-meta">One bullet per line</small>
              <VoiceInput
                onResult={(text) =>
                  setForm((prev) => ({
                    ...prev,
                    experience: prev.experience ? `${prev.experience}\n${text}` : text,
                  }))
                }
              />
            </div>
            <textarea
              id="experience"
              className="textarea"
              name="experience"
              placeholder="Software Engineer at Acme Corp..."
              value={form.experience}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="education">
              Education
            </label>
            <textarea
              id="education"
              className="textarea"
              name="education"
              placeholder="B.Sc. Computer Science - 2022"
              value={form.education}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="photo">
              Profile photo
            </label>
            <input
              id="photo"
              type="file"
              name="photo"
              accept="image/*"
              onChange={handleChange}
              className="file-input"
            />
            {form.photo && (
              <img src={URL.createObjectURL(form.photo)} alt="Preview" className="avatar" />
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Generating PDF..." : "Generate resume"}
          </button>
        </form>

        <aside className="preview-panel">
          <span className="preview-panel__title">Live preview</span>
          <div className="preview-panel__card">
            <div className="preview-item">
              <span className="preview-item__label">Name</span>
              <span className="preview-item__value">{form.name || "—"}</span>
            </div>
            <div className="preview-item">
              <span className="preview-item__label">Contact</span>
              <span className="preview-item__value">
                {form.email || "Email not added"}
                {"\n"}
                {form.phone || "Phone not added"}
              </span>
            </div>
            <div className="preview-item">
              <span className="preview-item__label">Skills</span>
              <span className="preview-item__value">
                {form.skills || "Waiting for your top skills"}
              </span>
            </div>
            <div className="preview-item">
              <span className="preview-item__label">Experience</span>
              <span className="preview-item__value">
                {form.experience || "Add experience details to see them here."}
              </span>
            </div>
            <div className="preview-item">
              <span className="preview-item__label">Education</span>
              <span className="preview-item__value">
                {form.education || "Add your education history"}
              </span>
            </div>
          </div>
          <p className="section-meta">Use voice input to capture quick ideas as you go.</p>
        </aside>
      </div>

      {pdfLink && (
        <div className="download-link-container text-center">
          <a
            href={pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="download-link"
            download
          >
            Download Resume
          </a>
        </div>
      )}
    </div>
  );
};

export default CreateResume;
