import React from "react";
import "./Maintenance.css";
import {
  FaExclamationTriangle,
  FaClock,
  FaCheckCircle,
  FaCog,
  FaSearch,
} from "react-icons/fa";
import Sidebar from "../../../components/Sidebar";
import { IoMdMenu } from "react-icons/io";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  CartesianGrid
} from "recharts";

// بيانات تجريبية للمشكلات
const issuesData = [
  { id: "#MST-001", cabinet: "Cabinet A-15", type: "Power", status: "New", date: "Oct 20, 2024", technician: "Mike Johnson" },
  { id: "#MST-002", cabinet: "Cabinet B-08", type: "Door", status: "In Progress", date: "Oct 19, 2024", technician: "John Smith" },
  { id: "#MST-003", cabinet: "Cabinet C-22", type: "Software", status: "Resolved", date: "Oct 18, 2024", technician: "Mike Johnson" },
];

// بيانات الرسم البياني — Issues By Type
const issueTypeData = [
  { type: "Power", issues: 8 },
  { type: "Door", issues: 12 },
  { type: "Software", issues: 5 },
  { type: "Connection", issues: 7 },
  { type: "Other", issues: 6 },
];

// بيانات الرسم البياني — Resolution Rate
const resolutionRateData = [
  { name: "New", value: 23, color: "#FFB400" },
  { name: "In Progress", value: 15, color: "#3A6FF0" },
  { name: "Resolved", value: 142, color: "#28A745" },
];

// بطاقة الإحصائيات
const IssueCard = ({ title, value, icon: Icon, bg, color }) => (
  <div className="issue-card">
    <div>
      <p className="issue-title">{title}</p>
      <h3 className="issue-value">{value}</h3>
    </div>
    <div className="issue-icon" style={{ backgroundColor: bg, color }}>
      <Icon />
    </div>
  </div>
);

// حالة المشكلة
const IssueStatus = ({ status }) => {
  let cls = "issue-status ";
  if (status === "New") cls += "status-new";
  else if (status === "In Progress") cls += "status-progress";
  else if (status === "Resolved") cls += "status-resolved";
  return <span className={cls}>{status}</span>;
};

const Maintenance = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="maintenance-main">
        <header>
          <h1>Maintenance & Issues</h1>
          <p>Monitor and manage maintenance reports and cabinet issues</p>
        </header>

        {/* كروت الإحصائيات */}
        <div className="issue-cards-row">
          <IssueCard title="New" value="23" icon={FaExclamationTriangle} bg="#fffbe6" color="#ffb400" />
          <IssueCard title="In Progress" value="15" icon={FaClock} bg="#e6f0ff" color="#007bff" />
          <IssueCard title="Resolved" value="142" icon={FaCheckCircle} bg="#e6ffe6" color="#28a745" />
          <IssueCard title="Total Issues" value="180" icon={FaCog} bg="#f8f9fc" color="#6c757d" />
        </div>

        {/* فلاتر البحث */}
        <div className="filters-row">
          <div className="search-box small">
            <FaSearch className="search-icon" />
            <input type="text" placeholder="Search issues..." />
          </div>

          <select><option>All Status</option></select>
          <select><option>All Types</option></select>
          <input type="text" placeholder="mm/dd/yyyy" />
        </div>

        {/* جدول المشكلات */}
        <div className="issues-table-card">
          <table className="issues-table">
            <thead>
              <tr>
                <th>Issue ID</th>
                <th>Cabinet</th>
                <th>Type</th>
                <th>Status</th>
                <th>Report Date</th>
                <th>Technician</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {issuesData.map((issue) => (
                <tr key={issue.id}>
                  <td className="issue-id">{issue.id}</td>
                  <td>{issue.cabinet}</td>
                  <td>{issue.type}</td>
                  <td><IssueStatus status={issue.status} /></td>
                  <td>{issue.date}</td>
                  <td>{issue.technician}</td>
                  <td><a href="#" className="view-link">View Details</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* الرسوم البيانية */}
        <div className="charts-row">
          {/* Bar Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Issues by Type</h3>
              <IoMdMenu className="chart-menu-icon" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={issueTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="issues" fill="#3A2DE4" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Resolution Rate</h3>
              <IoMdMenu className="chart-menu-icon" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={resolutionRateData}
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  dataKey="value"
                  label
                >
                  {resolutionRateData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Maintenance;
