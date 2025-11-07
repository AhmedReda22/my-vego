import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Notifications.css";
import { FaSearch, FaUpload, FaEye, FaTrashAlt } from "react-icons/fa";
import Sidebar from "../../../components/Sidebar";

const notificationsHistory = [
  {
    title: "System Maintenance Alert",
    audience: "All Users",
    type: "Warning",
    date: "Oct 25, 2024",
    status: "Delivered",
  },
  {
    title: "Welcome New Users",
    audience: "All Users",
    type: "Info",
    date: "Oct 24, 2024",
    status: "Pending",
  },
  {
    title: "Special Discount Offer",
    audience: "Specific Locker Area",
    type: "Promotion",
    date: "Oct 23, 2024",
    status: "Delivered",
  },
];

const NotificationType = ({ type }) => {
  let className = "notification-type";
  switch (type) {
    case "Warning":
      className += " type-warning";
      break;
    case "Info":
      className += " type-info";
      break;
    case "Promotion":
      className += " type-promotion";
      break;
    default:
      break;
  }
  return <span className={className}>{type}</span>;
};

const DeliveryStatus = ({ status }) => {
  let className = "delivery-status";
  switch (status) {
    case "Delivered":
      className += " status-delivered";
      break;
    case "Pending":
      className += " status-pending";
      break;
    default:
      break;
  }
  return <span className={className}>{status}</span>;
};

const ToggleSwitch = ({ id, checked, onChange }) => (
  <label className="toggle-switch">
    <input type="checkbox" id={id} checked={checked} onChange={onChange} />
    <span className="slider round"></span>
  </label>
);

const Notifications = () => {
  const navigate = useNavigate();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="notifications-main">
        <header>
          <h1>Notifications</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        {/* Tabs */}
        <div className="notifications-tabs">
          <button className="tab-btn active">Send Notifications</button>
          <button className="tab-btn" onClick={() => navigate("/alerts")}>
            Alerts
          </button>
        </div>

        {/* Send Notification Section */}
        <div className="send-notification-card">
          <h2>Send New Notification</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Notification Title</label>
              <input type="text" placeholder="Enter notification title" />
            </div>
            <div className="form-group">
              <label>Target Audience</label>
              <select>
                <option>All Users</option>
                <option>Specific Locker Area</option>
                <option>Admins</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>Message Content</label>
              <textarea rows="4" placeholder="Enter your message..."></textarea>
            </div>
            <div className="form-group">
              <label>Notification Type</label>
              <select>
                <option>Info</option>
                <option>Warning</option>
                <option>Promotion</option>
              </select>
            </div>
            <div className="form-group file-upload">
              <label>Upload Image or Icon (Optional)</label>
              <div className="file-input-wrapper">
                <FaUpload /> Choose File
                <input type="file" />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button className="cancel-btn">Cancel</button>
            <button className="send-btn">Send Notification</button>
          </div>
        </div>

        {/* Notifications History */}
        <div className="notifications-history-card">
          <h2>Notifications History</h2>
          <div className="history-header">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input type="text" placeholder="Search notifications..." />
            </div>
            <select className="filter-dropdown">
              <option>All Types</option>
            </select>
          </div>

          <table className="history-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Audience</th>
                <th>Type</th>
                <th>Date Sent</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {notificationsHistory.map((notif, index) => (
                <tr key={index}>
                  <td>{notif.title}</td>
                  <td>{notif.audience}</td>
                  <td>
                    <NotificationType type={notif.type} />
                  </td>
                  <td>{notif.date}</td>
                  <td>
                    <DeliveryStatus status={notif.status} />
                  </td>
                  <td className="action-icons">
                    <FaEye className="action-icon view-icon" />
                    <FaTrashAlt className="action-icon delete-icon" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Preferences */}
        <div className="notification-preferences-card">
          <h2>Notification Preferences</h2>

          <div className="preference-item">
            <div className="pref-details">
              <h3>Enable Push Notifications</h3>
              <p>Send real-time push notifications</p>
            </div>
            <ToggleSwitch
              id="push"
              checked={pushEnabled}
              onChange={() => setPushEnabled(!pushEnabled)}
            />
          </div>

          <div className="preference-item">
            <div className="pref-details">
              <h3>Enable Email Alerts</h3>
              <p>Send notification summaries via email</p>
            </div>
            <ToggleSwitch
              id="email"
              checked={emailEnabled}
              onChange={() => setEmailEnabled(!emailEnabled)}
            />
          </div>

          <div className="preference-item">
            <div className="pref-details">
              <h3>Enable SMS Notifications</h3>
              <p>Send urgent notifications via SMS</p>
            </div>
            <ToggleSwitch
              id="sms"
              checked={smsEnabled}
              onChange={() => setSmsEnabled(!smsEnabled)}
            />
          </div>

          <button className="save-settings-btn">Save Settings</button>
        </div>
      </main>
    </div>
  );
};

export default Notifications;
