import React from "react";

export default function JobDetail({ selectedJob, goHome, goAdvice }) {
  if (!selectedJob) return null;

  return (
    <div className="job-detail-page" style={{ padding: "40px", color: "#fff" }}>
      <button
        onClick={goHome}
        style={{
          marginBottom: "20px",
          backgroundColor: "#f06292",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ← Back to Jobs
      </button>

      <div
        style={{
          backgroundColor: "#0a1a33",
          borderRadius: "12px",
          padding: "30px",
          boxShadow: "0 0 10px rgba(0,0,0,0.5)",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        {/* Company Logo */}
        {selectedJob.image && (
          <img
            src={selectedJob.image}
            alt={selectedJob.company_name}
            style={{
              width: "120px",
              height: "120px",
              objectFit: "contain",
              marginBottom: "20px",
              borderRadius: "8px",
              backgroundColor: "#fff",
              padding: "10px",
            }}
          />
        )}

        {/* Job Info */}
        <h2 style={{ marginBottom: "10px", color: "#f06292" }}>
          {selectedJob.title}
        </h2>
        <p>
          <strong>Company:</strong> {selectedJob.company_name}
        </p>
        <p>
          <strong>Salary:</strong> {selectedJob.salary}
        </p>

        {/* Description (Render HTML) */}
        <div
          className="job-description"
          style={{
            backgroundColor: "#15223b",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
            lineHeight: "1.6",
          }}
          dangerouslySetInnerHTML={{
            __html: selectedJob.description || "<p>No description available.</p>",
          }}
        />

        {/* Apply Button */}
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <a
            href={selectedJob.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: "#4caf50",
              padding: "12px 25px",
              color: "#fff",
              textDecoration: "none",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Apply Now
          </a>
        </div>
      </div>

      {/* Optional Section Navigation */}
      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <button
          onClick={goAdvice}
          style={{
            backgroundColor: "#2196f3",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Career Advice →
        </button>
      </div>
    </div>
  );
}
