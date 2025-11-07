import React from "react";
import "./Lockers.css";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaEye,
  FaEdit,
  FaPlus,
} from "react-icons/fa";
import { MdOutlineLock } from "react-icons/md";
import Sidebar from "../../../components/Sidebar";

// بطاقة الإحصائيات
const StatCard = ({ title, value, icon: Icon, iconBg, iconColor, valueColor }) => (
  <div className="stat-card">
    <div className="card-content">
      <p className="card-title">{title}</p>
      <span className="card-value" style={{ color: valueColor }}>{value}</span>
    </div>
    <div className="card-icon" style={{ backgroundColor: iconBg, color: iconColor }}>
      <Icon />
    </div>
  </div>
);

// بطاقة الخزانة التفصيلية
const LockerCard = ({ status, manager, uptime, managerAssigned = true }) => {
  let statusText = "";
  let statusColor = "";
  let statusIcon = null;

  switch (status) {
    case "Active":
      statusText = "Active";
      statusColor = "#4caf50";
      statusIcon = <FaCheckCircle />;
      break;
    case "Faulty":
      statusText = "Faulty";
      statusColor = "#f44336";
      statusIcon = <FaTimesCircle />;
      break;
    case "Offline":
      statusText = "Offline";
      statusColor = "#ff9800";
      statusIcon = <FaExclamationTriangle />;
      break;
    default:
      statusText = "Unknown";
      statusColor = "#9e9e9e";
  }

  const uptimeColor = uptime === "0%" ? "#f44336" : uptime === "85.2%" ? "#ff9800" : "#4caf50";

  return (
    <div className="locker-card">
      <div className="locker-header">
        <h4 className="locker-title">University Campus</h4>
        <div className="scooter-count">
          <span>8</span>
          <p>Scooters</p>
        </div>
      </div>

      <p className="locker-subtitle">University District, Campus Ave</p>

      <div className="locker-status" style={{ backgroundColor: statusColor, color: "white" }}>
        {statusIcon} {statusText}
      </div>

      <div className="locker-details">
        <div className="detail-row">
          <span className="detail-label">Manager:</span>
          <span className="detail-value">{managerAssigned ? manager : "Unassigned"}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Uptime:</span>
          <span className="detail-value" style={{ color: uptimeColor }}>{uptime}</span>
        </div>
      </div>

      <div className="locker-actions">
        <button className="view-btn"><FaEye /> View</button>
        <button className="edit-btn"><FaEdit /> Edit</button>
      </div>
    </div>
  );
};

const Lockers = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="lockers-main">
        <header>
          <h1>Lockers</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        <div className="stat-cards-container">
          <StatCard title="Total Lockers" value="24" icon={MdOutlineLock} iconBg="#e6e6ff" iconColor="#3a2de4" valueColor="#333" />
          <StatCard title="Active Lockers" value="18" icon={FaCheckCircle} iconBg="#e6ffe6" iconColor="#4caf50" valueColor="#4caf50" />
          <StatCard title="Offline Lockers" value="4" icon={FaExclamationTriangle} iconBg="#fff0e6" iconColor="#ff9800" valueColor="#ff9800" />
          <StatCard title="Faulty Lockers" value="2" icon={FaTimesCircle} iconBg="#ffe6e6" iconColor="#f44336" valueColor="#f44336" />
        </div>

        <div className="lockers-section">
          <div className="section-header">
            <div>
              <h2>Super Admin Lockers</h2>
              <p>Manage all lockers owned and operated directly by the Super Admin.</p>
            </div>
            <button className="add-locker-btn">
              <FaPlus /> Add Locker
            </button>
          </div>

          <div className="filters-bar">
            <select className="filter-dropdown"><option>All Status</option></select>
            <select className="filter-dropdown"><option>All Areas</option></select>
            <select className="filter-dropdown"><option>All Managers</option></select>
          </div>

          <div className="locker-cards-grid">
            <LockerCard status="Active" manager="Sarah Johnson" uptime="98.5%" />
            <LockerCard status="Faulty" manager="Sarah Johnson" uptime="0%" managerAssigned={false} />
            <LockerCard status="Offline" manager="Sarah Johnson" uptime="85.2%" />
            <LockerCard status="Active" manager="Sarah Johnson" uptime="98.5%" />
            <LockerCard status="Faulty" manager="Sarah Johnson" uptime="98.5%" />
            <LockerCard status="Offline" manager="Sarah Johnson" uptime="98.5%" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Lockers;
