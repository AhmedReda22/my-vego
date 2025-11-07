import React, { useState } from "react";
import "./PrivacyPolicy.css";
import { FaSave } from "react-icons/fa";
import Sidebar from "../../../components/Sidebar";

const PrivacyPolicy = () => {
  const [policy, setPolicy] = useState(
    `1. ACCEPTANCE OF TERMS By accessing and using this platform, you accept and agree to be bound by the terms and provision of this agreement.
2. DATA COLLECTION We collect necessary data to improve user experience and ensure secure transactions.
3. USER PRIVACY All collected data is handled with confidentiality and will not be shared without consent.
4. SECURITY We implement advanced measures to protect stored data.
5. UPDATES We may update this policy occasionally. Users will be informed of major changes.`
  );

  const handleSave = () => {
    console.log("Saved Privacy Policy:", policy);
  };

  return (
    <div className="privacy-dashboard">
      <Sidebar />

      <main className="privacy-main">
        <header className="privacy-header">
          <h1>Privacy Policy</h1>
          <p>Manage your platform privacy and security information</p>
        </header>

        <section className="privacy-card">
          <h2>Edit Privacy Policy</h2>
          <p className="subtitle">Update your privacy policy content and security details</p>

          <label className="privacy-label">Policy Content</label>

          <textarea
            className="privacy-textarea"
            value={policy}
            onChange={(e) => setPolicy(e.target.value)}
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

export default PrivacyPolicy;
