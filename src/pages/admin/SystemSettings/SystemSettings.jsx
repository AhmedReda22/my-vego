import React, { useState } from "react";
import "./SystemSettings.css";
import {
  FaHome,
  FaCube,
  FaUserCog,
  FaChartBar,
  FaTools,
  FaBell,
  FaUsers,
  FaCog,
  FaMapMarkerAlt,
  FaUpload,
  FaPalette,
  FaSave,
  FaUndo,
  FaCheck,
} from "react-icons/fa";
import { MdOutlineInfo } from "react-icons/md";
import Sidebar from "../../../components/Sidebar"; // ✅ استخدام السايدبار الحقيقي

// مكون تبديل الإعدادات (Toggle Switch)
const ToggleSwitch = ({ id, checked, onChange }) => (
  <label className="toggle-switch">
    <input type="checkbox" id={id} checked={checked} onChange={onChange} />
    <span className="slider round"></span>
  </label>
);

// المكون الرئيسي لصفحة إعدادات النظام
const SystemSettings = () => {
  const [autoBackupEnabled, setAutoBackupEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [passwordResetEnabled, setPasswordResetEnabled] = useState(false);

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="settings-main">
        <header>
          <h1>System Settings</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        {/* General Settings */}
        <div className="settings-card">
          <h2>General Settings</h2>
          <div className="form-grid-settings">
            <div className="form-group">
              <label htmlFor="default-lang">Default Language</label>
              <select id="default-lang" defaultValue="English">
                <option>English</option>
                <option>Arabic</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="default-currency">Default Currency</label>
              <select id="default-currency" defaultValue="SAR">
                <option>SAR</option>
                <option>USD</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="time-zone">Time Zone</label>
              <select id="time-zone" defaultValue="Auto-detect">
                <option>Auto-detect</option>
                <option>GMT+3</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="system-mode">System Mode</label>
              <select id="system-mode" defaultValue="Live">
                <option>Live</option>
                <option>Maintenance</option>
              </select>
            </div>
          </div>
          <div className="form-actions-general">
            <button className="save-changes-btn">Save Changes</button>
          </div>
        </div>

        {/* Communication Settings */}
        <div className="settings-card">
          <h2>Communication Settings</h2>
          <div className="form-grid-settings">
            <div className="form-group">
              <label htmlFor="official-email">Official Email Address</label>
              <input type="email" id="official-email" defaultValue="admin@company.com" />
            </div>
            <div className="form-group">
              <label htmlFor="support-phone">Support Phone Number</label>
              <input type="tel" id="support-phone" defaultValue="+1 (555) 123-4567" />
            </div>
            <div className="form-group">
              <label htmlFor="sender-name">Notification Sender Name</label>
              <input type="text" id="sender-name" defaultValue="Company Support" />
            </div>
            <div className="form-group">
              <label htmlFor="outgoing-server">Outgoing Email Server</label>
              <input type="text" id="outgoing-server" defaultValue="SMTP server or API key" />
            </div>
          </div>
          <div className="form-actions-communication">
            <button className="test-email-btn">Test Email</button>
            <button className="save-settings-btn">Save Settings</button>
          </div>
        </div>

        {/* Brand Customization */}
        <div className="settings-card">
          <h2>Brand Customization</h2>
          <div className="brand-customization-grid">
            <div className="upload-logo-section">
              <label>Upload Logo</label>
              <div className="logo-upload-box">
                <FaUpload className="upload-icon" />
                <p>Click to upload or drag and drop</p>
                <p className="upload-info">PNG, JPG up to 2MB</p>
              </div>
            </div>

            <div className="live-preview-section">
              <label>Live Preview</label>
              <div className="preview-box">
                <FaPalette className="preview-icon" />
                <p className="brand-name">Your Brand</p>
                <div className="progress-bar"></div>
              </div>
            </div>

            <div className="color-picker-group">
              <label htmlFor="primary-color">Primary Color</label>
              <input type="color" id="primary-color" defaultValue="#3E1596" />
              <span className="color-hex">#3E1596</span>
            </div>
            <div className="color-picker-group">
              <label htmlFor="secondary-color">Secondary Color</label>
              <input type="color" id="secondary-color" defaultValue="#1C1FC1" />
              <span className="color-hex">#1C1FC1</span>
            </div>
            <div className="form-group full-width">
              <label htmlFor="dashboard-theme">Dashboard Theme</label>
              <select id="dashboard-theme" defaultValue="Light">
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>
          </div>
          <div className="form-actions-branding">
            <button className="save-branding-btn">Save Branding</button>
          </div>
        </div>

        {/* Backup & Security */}
        <div className="settings-card">
          <h2>Backup & Security</h2>
          <div className="backup-security-grid">
            <div className="backup-actions">
              <button className="backup-btn create-backup-btn">
                <FaSave /> Create Manual Backup
              </button>
              <button className="backup-btn restore-backup-btn">
                <FaUndo /> Restore Backup
              </button>
              <div className="backup-info-box">
                <MdOutlineInfo />
                <p>All backups are stored securely and encrypted.</p>
              </div>
            </div>
            <div className="security-toggles">
              <div className="toggle-item">
                <label htmlFor="auto-backup">Enable Auto Backup (daily)</label>
                <ToggleSwitch
                  id="auto-backup"
                  checked={autoBackupEnabled}
                  onChange={() => setAutoBackupEnabled(!autoBackupEnabled)}
                />
              </div>
              <div className="toggle-item">
                <label htmlFor="two-factor">Enable Two-Factor Authentication (2FA)</label>
                <ToggleSwitch
                  id="two-factor"
                  checked={twoFactorEnabled}
                  onChange={() => setTwoFactorEnabled(!twoFactorEnabled)}
                />
              </div>
              <div className="toggle-item">
                <label htmlFor="password-reset">Allow Password Reset by Email</label>
                <ToggleSwitch
                  id="password-reset"
                  checked={passwordResetEnabled}
                  onChange={() => setPasswordResetEnabled(!passwordResetEnabled)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Global Actions */}
        <div className="global-actions">
          <button className="cancel-btn">Cancel</button>
          <button className="save-all-btn">
            <FaCheck /> Save All Changes
          </button>
        </div>
      </main>
    </div>
  );
};

export default SystemSettings;
