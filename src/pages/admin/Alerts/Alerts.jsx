import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Alerts.css";
import Sidebar from "../../../components/Sidebar";
import {
  FaCheck,
  FaClock,
  FaMapPin,
} from "react-icons/fa";
import { MdOutlineLock } from "react-icons/md";
import { FaCreditCard, FaWrench } from "react-icons/fa";

const alertsData = [
  {
    id: 1,
    type: "Cabinet Status",
    title: "Cabinet #12 Disconnected",
    message: "Connection lost with cabinet located at Building A, Floor 2",
    time: "2 minutes ago",
    location: "Building A",
    icon: MdOutlineLock,
    color: "#3a2de4",
    unread: true,
  },
  {
    id: 2,
    type: "Payments",
    title: "Payment Failed",
    message: "Transaction #TXN-2024-001 failed",
    time: "5 minutes ago",
    amount: "$25.00",
    icon: FaCreditCard,
    color: "#f44336",
    unread: true,
  },
  {
    id: 3,
    type: "Maintenance",
    title: "Maintenance Completed",
    message: "Scheduled maintenance on Cabinet #15 completed successfully",
    time: "3 hours ago",
    location: "Tech Team",
    icon: FaWrench,
    color: "#4caf50",
    unread: false,
  },
];

const AlertCard = ({ alert }) => {
  const Icon = alert.icon;
  const cardClass = `alert-card ${alert.unread ? "unread" : ""}`;
  return (
    <div className={cardClass} style={{ borderLeftColor: alert.color }}>
      <div
        className="alert-icon-container"
        style={{ backgroundColor: alert.color, color: "white" }}
      >
        <Icon />
      </div>
      <div className="alert-content">
        <h3 className="alert-title">{alert.title}</h3>
        <p className="alert-message">{alert.message}</p>
        <div className="alert-meta">
          <span className="alert-time">
            <FaClock /> {alert.time}
          </span>
          {alert.location && (
            <span className="alert-location">
              <FaMapPin /> {alert.location}
            </span>
          )}
          {alert.amount && <span className="alert-amount">{alert.amount}</span>}
        </div>
      </div>
      {alert.unread && (
        <div className="unread-dot" style={{ backgroundColor: alert.color }}></div>
      )}
    </div>
  );
};

const Alerts = () => {
  const navigate = useNavigate();
  const filterButtons = ["All", "Cabinet Status", "Payments", "Maintenance"];
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="dashboard-container">
      <Sidebar />
      <main className="alerts-main">
        <header>
          <h1>Notifications</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        {/* Tabs */}
        <div className="notifications-tabs">
          <button className="tab-btn" onClick={() => navigate("/notifications")}>
            Send Notifications
          </button>
          <button className="tab-btn active">Alerts</button>
        </div>

        {/* Filter Section */}
        <div className="filter-alerts-section">
          <h2>Filter Alerts</h2>
          <div className="filter-controls">
            <div className="filter-buttons">
              {filterButtons.map((filter) => (
                <button
                  key={filter}
                  className={
                    activeFilter === filter ? "filter-btn active" : "filter-btn"
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <button className="mark-read-btn">
              <FaCheck /> Mark All as Read
            </button>
          </div>
        </div>

        <div className="alerts-list">
          {alertsData
            .filter(
              (alert) => activeFilter === "All" || alert.type === activeFilter
            )
            .map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
        </div>
      </main>
    </div>
  );
};

export default Alerts;
