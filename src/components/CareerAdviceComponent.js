import React from "react";
import "./CareerAdviceComponent.css";

export default function CareerAdvice({ goHome }) {
  const adviceList = [
    {
      title: "Tailor Your Resume",
      description:
        "Customize your resume for each job you apply to. Highlight skills and experience that match the job description.",
    },
    {
      title: "Network Effectively",
      description:
        "Connect with professionals in your field via LinkedIn, meetups, and online communities to discover opportunities.",
    },
    {
      title: "Prepare for Interviews",
      description:
        "Practice common interview questions, research the company, and prepare your own questions to ask.",
    },
    {
      title: "Upskill Continuously",
      description:
        "Take online courses, certifications, or workshops to improve your skillset and stay relevant in your industry.",
    },
    {
      title: "Build a Portfolio",
      description:
        "Showcase your projects, achievements, and work samples online to impress potential employers.",
    },
  ];

  return (
    <section className="career-advice-section">
      <div className="advice-header">
        <h1>Career Advice</h1>
        <button className="back-home-btn" onClick={goHome}>
          ← Back to Home
        </button>
      </div>
      <p className="advice-intro">
        Here are some practical tips to help you grow in your career and land your dream job.
      </p>
      <div className="advice-grid">
        {adviceList.map((advice, index) => (
          <div key={index} className="advice-card">
            <h3>{advice.title}</h3>
            <p>{advice.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
