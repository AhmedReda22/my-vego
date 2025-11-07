import React from "react";
import "./Dashboard.css";
import { IoMdMenu } from "react-icons/io";
import {
  FaChartLine,
  FaUsers,
  FaBell,
  FaTools,
  FaUserCog,
  FaBicycle,
  FaMotorcycle,
  FaCube,
  FaCrown,
} from "react-icons/fa";
import Sidebar from "../../../components/Sidebar";

// مكون بطاقة الإحصائيات
const StatCard = ({ title, value, icon: Icon, iconBg, iconColor }) => (
  <div className="stat-card">
    <div className="card-content">
      <p className="card-title">{title}</p>
      <span className="card-value">{value}</span>
    </div>
    <div className="card-icon" style={{ backgroundColor: iconBg, color: iconColor }}>
      <Icon />
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="dashboard-main">
        <header>
          <h1>Overview</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        {/* بطاقات الإحصائيات */}
        <div className="stat-cards-container">
          <StatCard title="Total Users" value="12,847" icon={FaUsers} iconBg="#e6e6ff" iconColor="#3a2de4" />
          <StatCard title="Total Lockers" value="156" icon={FaCube} iconBg="#e6ffe6" iconColor="#4caf50" />
          <StatCard title="Your Lockers" value="100" icon={FaCrown} iconBg="#ffe6ff" iconColor="#9c27b0" />
          <StatCard title="Admins Lockers" value="45" icon={FaUserCog} iconBg="#fff0e6" iconColor="#ff9800" />
          <StatCard title="Active Scooters" value="1,234" icon={FaMotorcycle} iconBg="#ffe6e6" iconColor="#f44336" />
          <StatCard title="Active Bikes" value="2,156" icon={FaBicycle} iconBg="#e6f9ff" iconColor="#03a9f4" />
        </div>

        {/* الرسوم البيانية */}
        <div className="charts-row">
          <div className="chart-card">
            <div className="chart-header">
              <h3>Daily Revenue Trends (30 days)</h3>
              <IoMdMenu className="chart-menu-icon" />
            </div>
            <div className="chart-placeholder line-chart">
              <p>Line Chart Placeholder</p>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <h3>Usage Distribution</h3>
              <IoMdMenu className="chart-menu-icon" />
            </div>
            <div className="chart-placeholder pie-chart">
              <p>Pie Chart Placeholder</p>
            </div>
          </div>
        </div>

        {/* الخريطة */}
        <div className="map-card">
          <h3>Active Cabinets by Region</h3>
          <div className="map-placeholder">
            <div className="map-legend">
              <span className="online-dot"></span> Online (115)
              <span className="offline-dot"></span> Offline (13)
            </div>
            <p>Map Placeholder with Markers</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
