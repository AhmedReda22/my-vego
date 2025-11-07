import React, { useState } from "react";
import "./TermsOfUse.css";
import { FaSave } from "react-icons/fa";
import Sidebar from "../../../components/Sidebar";

const TermsOfUse = () => {
  const [terms, setTerms] = useState(
    `1. ACCEPTANCE OF TERMS By accessing and using this platform...`
  );

  const handleSave = () => {
    // TODO: Add API request
    console.log("Saved Terms:", terms);
  };

  return (
    <div className="terms-dashboard">
      <Sidebar />

      <main className="terms-main">
        <header className="terms-header">
          <h1>Terms of Use</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        <section className="terms-card">
          <h2>Edit Terms of Use</h2>
          <p className="subtitle">Update your terms of use content and legal information</p>

          <label className="terms-label">Terms Content</label>

          <textarea
            className="terms-textarea"
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
          />

          <div className="actions">
            <button className="cancel-btn">Cancel</button>
            <button className="save-btn" onClick={handleSave}>
              <FaSave /> Save Changes
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TermsOfUse;
