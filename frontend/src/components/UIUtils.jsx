// UIUtils.jsx
import React from "react";

// Loading Indicator
export const Loading = () => <p className="text-center mt-4 section-meta">Loading...</p>;

// Toast Message
export const Toast = ({ message }) => (message ? <div className="toast">{message}</div> : null);

// PDF Download Button
export const PdfButton = ({ link }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
    Download Resume PDF
  </a>
);

// QR / Photo Preview
export const PreviewImage = ({ file }) =>
  file ? <img src={URL.createObjectURL(file)} alt="Preview" className="avatar" /> : null;
