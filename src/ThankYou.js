import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./App.css";

function ThankYou() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.formData || {};

  return (
    <div className="thankyou-container">
      <div className="thankyou-card">
        <h1>🎉 Thank You, {data.name || "User"}!</h1>
        <p>Your information has been successfully submitted.</p>

        <div className="info-box">
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Phone:</strong> {data.phone}</p>
          <p><strong>Address:</strong> {data.address}</p>
          <p><strong>Message:</strong> {data.message}</p>
        </div>

        <button onClick={() => navigate("/")}>← Go Back</button>
      </div>
    </div>
  );
}

export default ThankYou;
