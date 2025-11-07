import React from "react";
import "./UserManagement.css";
import {
  FaSearch,
  FaFilter,
  FaStar,
  FaEllipsisV,
} from "react-icons/fa";
import Sidebar from "../../../components/Sidebar";

// ✅ Dummy users data
const usersData = [
  {
    id: "USR001",
    name: "Sarah Johnson",
    trips: 23,
    rating: 4.8,
    spending: 342.5,
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: "USR002",
    name: "Michael Chen",
    trips: 15,
    rating: 4.5,
    spending: 225.8,
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=68",
  },
  {
    id: "USR003",
    name: "Emma Wilson",
    trips: 8,
    rating: 3.2,
    spending: 95.2,
    status: "Block",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
];

// ⭐ Rating component
const Rating = ({ value }) => {
  const fullStars = Math.floor(value);
  const emptyStars = 5 - Math.ceil(value);
  const hasHalfStar = value % 1 !== 0;

  const stars = [];
  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} className="star full" />);
  }
  if (hasHalfStar) {
    stars.push(<FaStar key="half" className="star half" />);
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FaStar key={`empty-${i}`} className="star empty" />);
  }

  return (
    <div className="rating-container">
      <span className="rating-value">{value}</span>
      <div className="stars-list">{stars}</div>
    </div>
  );
};

// 🟢 User Status Component
const UserStatus = ({ status }) => {
  const className = status === "Active" ? "status-active" : "status-block";
  return <span className={`user-status ${className}`}>{status}</span>;
};

// 🧩 Main User Management Page
const UserManagement = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="user-management-main">
        <header>
          <h1>User Management</h1>
          <p>View and manage all registered users in the system</p>
        </header>

        {/* 🔍 Search and Filter Bar */}
        <div className="search-filter-bar">
          <div className="search-input-group">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by name, phone, or user ID..."
            />
          </div>
          <button className="search-btn">
            <FaSearch /> Search
          </button>
          <button className="filter-btn">
            <FaFilter /> Filter
          </button>
        </div>

        {/* 📋 Users Table */}
        <div className="users-table-card">
          <div className="table-header-info">
            <h2>All Users</h2>
            <span className="total-users-count">1,247 total users</span>
          </div>

          <table className="users-table">
            <thead>
              <tr>
                <th>User Name</th>
                <th>Number of Trips</th>
                <th>Average Rating</th>
                <th>Total Spending</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersData.map((user) => (
                <tr key={user.id}>
                  <td className="user-name-cell">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="user-avatar"
                    />
                    <div className="user-details">
                      <span className="user-full-name">{user.name}</span>
                      <span className="user-id">ID: {user.id}</span>
                    </div>
                  </td>
                  <td>{user.trips}</td>
                  <td>
                    <Rating value={user.rating} />
                  </td>
                  <td>${user.spending.toFixed(2)}</td>
                  <td>
                    <UserStatus status={user.status} />
                  </td>
                  <td>
                    <FaEllipsisV className="actions-menu-icon" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* 🔢 Pagination */}
          <div className="pagination-footer">
            <span className="results-info">
              Showing 1 to 3 of 1,247 results
            </span>
            <div className="pagination-controls">
              <button className="pagination-btn">Previous</button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
              <button className="pagination-btn">Next</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserManagement;
