// src/services/resumeService.js
import axios from "axios";
import { API_URL } from "../config";

const API_BASE = `${API_URL}/api/resume`; // Backend base URL
const COMMENTS_BASE = `${API_URL}/api/comments`;

// ------------------ Resume API ------------------

// Create new resume
export const createResume = async (formData) => {
  const res = await axios.post(`${API_BASE}/create`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// Get a resume by ID
export const getResume = async (resumeId) => {
  const res = await axios.get(`${API_BASE}/${resumeId}`);
  return res.data;
};

// Update resume (optional, for versioning)
export const updateResume = async (resumeId, formData) => {
  const res = await axios.put(`${API_BASE}/update/${resumeId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// ------------------ Resume Versions ------------------

// Get all versions for a resume
export const getResumeVersions = async (resumeId) => {
  const res = await axios.get(`${API_BASE}/versions/${resumeId}`);
  return res.data;
};

// Create a new version (usually automatic on update)
export const createResumeVersion = async (resumeId, data) => {
  const res = await axios.post(`${API_BASE}/update/${resumeId}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// ------------------ Comments / Feedback ------------------

// Get comments for a specific version
export const getComments = async (versionId) => {
  const res = await axios.get(`${COMMENTS_BASE}/${versionId}`);
  return res.data;
};

// Add a new comment to a version
export const addComment = async (versionId, text, createdBy = "Mentor/Admin") => {
  const res = await axios.post(`${COMMENTS_BASE}/${versionId}`, { text, createdBy });
  return res.data;
};
