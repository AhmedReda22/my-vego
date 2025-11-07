import React from "react";
import "./Revenue.css";
import {
  FaDollarSign,
  FaCalendarAlt,
  FaBicycle,
  FaChartLine,
  FaUserCircle,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";
import Sidebar from "../../../components/Sidebar";

// بيانات أداء الخزائن
const cabinetData = [
  { id: "CAB-001", rentals: 156, revenue: "$3,120", faultRate: "2.1%", color: "#4caf50" },
  { id: "CAB-002", rentals: 134, revenue: "$2,680", faultRate: "4.5%", color: "#ff9800" },
  { id: "CAB-003", rentals: 128, revenue: "$2,560", faultRate: "1.8%", color: "#4caf50" },
  { id: "CAB-004", rentals: 112, revenue: "$2,240", faultRate: "7.2%", color: "#f44336" },
  { id: "CAB-005", rentals: 98, revenue: "$1,960", faultRate: "0.5%", color: "#4caf50" },
];

// بيانات المعاملات الأخيرة
const transactions = [
  { name: "John Doe", cabinet: "CAB-001", method: "Card", amount: "$18.50", time: "2 min ago" },
  { name: "Sarah Smith", cabinet: "CAB-003", method: "PayPal", amount: "$22.00", time: "5 min ago" },
  { name: "Mike Johnson", cabinet: "CAB-002", method: "Card", amount: "$15.75", time: "12 min ago" },
  { name: "Emily Davis", cabinet: "CAB-004", method: "Cash", amount: "$12.00", time: "20 min ago" },
];

// بيانات الرسم البياني الخطي
const revenueTrendData = [
  { day: "Mon", revenue: 3200 },
  { day: "Tue", revenue: 2800 },
  { day: "Wed", revenue: 3500 },
  { day: "Thu", revenue: 3000 },
  { day: "Fri", revenue: 4000 },
  { day: "Sat", revenue: 4200 },
  { day: "Sun", revenue: 3800 },
];

// بيانات توزيع الأرباح
const earningsDistribution = [
  { name: "Lockers", value: 55 },
  { name: "Subscriptions", value: 25 },
  { name: "Maintenance", value: 10 },
  { name: "Others", value: 10 },
];
const COLORS = ["#3a2de4", "#4caf50", "#ff9800", "#9c27b0"];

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

const Revenue = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="revenue-main">
        <header>
          <h1>Revenue Dashboard</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        {/* بطاقات الإحصائيات */}
        <div className="stat-cards-container">
          <StatCard title="Total Revenue" value="$24,580" icon={FaDollarSign} iconBg="#e6ffe6" iconColor="#4caf50" />
          <StatCard title="Monthly Revenue" value="$8,920" icon={FaCalendarAlt} iconBg="#e6e6ff" iconColor="#3a2de4" />
          <StatCard title="Total Rides" value="1,245" icon={FaBicycle} iconBg="#ffe6ff" iconColor="#9c27b0" />
          <StatCard title="Avg Income/Ride" value="$19.74" icon={FaChartLine} iconBg="#fff0e6" iconColor="#ff9800" />
        </div>

        {/* الرسوم البيانية */}
        <div className="charts-row">
          <div className="chart-card revenue-trend">
            <div className="chart-header">
              <h3>Revenue Trend</h3>
              <select className="filter-dropdown">
                <option>Last 7 Days</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={revenueTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#3a2de4" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card earnings-distribution">
            <div className="chart-header">
              <h3>Earnings Distribution</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={earningsDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {earningsDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* الأداء والمعاملات */}
        <div className="bottom-row">
          <div className="cabinet-performance-card">
            <h3>Cabinet Performance</h3>
            <table className="performance-table">
              <thead>
                <tr>
                  <th>Cabinet ID</th>
                  <th>Rentals</th>
                  <th>Revenue</th>
                  <th>Fault Rate</th>
                </tr>
              </thead>
              <tbody>
                {cabinetData.map((cabinet) => (
                  <tr key={cabinet.id}>
                    <td style={{ color: "#3a2de4", fontWeight: 600 }}>{cabinet.id}</td>
                    <td>{cabinet.rentals}</td>
                    <td>{cabinet.revenue}</td>
                    <td style={{ color: cabinet.color, fontWeight: 600 }}>{cabinet.faultRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="recent-transactions-card">
            <h3>Recent Transactions</h3>
            <div className="transactions-list">
              {transactions.map((tx, index) => (
                <div key={index} className="transaction-item">
                  <div className="tx-left">
                    <FaUserCircle className="tx-icon" />
                    <div className="tx-details">
                      <p className="tx-name">{tx.name}</p>
                      <p className="tx-method">{tx.cabinet} • {tx.method}</p>
                    </div>
                  </div>
                  <div className="tx-right">
                    <p className="tx-amount">{tx.amount}</p>
                    <p className="tx-time">{tx.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Revenue;
