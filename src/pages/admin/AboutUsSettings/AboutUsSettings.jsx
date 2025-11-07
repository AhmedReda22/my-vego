import React, { useState } from "react";
import "./AboutUsSettings.css";
import { FaSave, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { MdOutlineImage } from "react-icons/md";
import Sidebar from "../../../components/Sidebar";

const AboutUsSettings = () => {
  const [companyTitle, setCompanyTitle] = useState("Your Company Name");
  const [aboutDescription, setAboutDescription] = useState(
    `We are a leading company dedicated to providing high-quality services and value to our customers. Our mission is to deliver excellence and build long-term trust with our clients.`
  );

  const [socialLinks, setSocialLinks] = useState({
    facebook: "https://facebook.com/yourpage",
    instagram: "https://instagram.com/yourprofile",
    twitter: "https://twitter.com/yourhandle",
    linkedin: "https://linkedin.com/company/yourcompany",
  });

  const handleSave = () => {
    console.log("Company Title:", companyTitle);
    console.log("About Description:", aboutDescription);
    console.log("Social Links:", socialLinks);
  };

  return (
    <div className="about-dashboard">
      <Sidebar />

      <main className="about-main">
        <header className="about-header">
          <h1>About Us Settings</h1>
          <p>Manage your company profile and public information</p>
        </header>

        <section className="about-card">
          <h2>Company Information</h2>
          <p className="subtitle">Update your company's identity and introduction</p>

          <label className="about-label">Company Title</label>
          <input
            type="text"
            className="about-input"
            value={companyTitle}
            onChange={(e) => setCompanyTitle(e.target.value)}
          />

          <label className="about-label">About Us Description</label>
          <textarea
            className="about-textarea"
            value={aboutDescription}
            onChange={(e) => setAboutDescription(e.target.value)}
          />

          <label className="about-label">Company Logo</label>
          <div className="logo-upload-box">
            <MdOutlineImage className="upload-icon" />
            <p>Drop your logo here or click to browse</p>
            <button className="choose-file-btn">Choose File</button>
          </div>
        </section>

        <section className="about-card">
          <h2>Social Media Links</h2>

          <div className="social-list">
            <label><FaFacebook /> Facebook</label>
            <input
              type="text"
              className="about-input"
              value={socialLinks.facebook}
              onChange={(e) => setSocialLinks({ ...socialLinks, facebook: e.target.value })}
            />

            <label><FaInstagram /> Instagram</label>
            <input
              type="text"
              className="about-input"
              value={socialLinks.instagram}
              onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })}
            />

            <label><FaTwitter /> Twitter</label>
            <input
              type="text"
              className="about-input"
              value={socialLinks.twitter}
              onChange={(e) => setSocialLinks({ ...socialLinks, twitter: e.target.value })}
            />

            <label><FaLinkedin /> LinkedIn</label>
            <input
              type="text"
              className="about-input"
              value={socialLinks.linkedin}
              onChange={(e) => setSocialLinks({ ...socialLinks, linkedin: e.target.value })}
            />
          </div>
        </section>

        <div className="actions">
          <button className="cancel-btn">Cancel</button>
          <button className="save-btn" onClick={handleSave}>
            <FaSave /> Save Changes
          </button>
        </div>
      </main>
    </div>
  );
};

export default AboutUsSettings;
