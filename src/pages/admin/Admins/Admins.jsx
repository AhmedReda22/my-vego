import React from "react";
import "./Admins.css";
import Sidebar from "../../../components/Sidebar";
import { FaPlus, FaFilter } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const Admins = () => {
    const navigate = useNavigate();
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="admins-main">
        {/* Header */}
        <header className="admins-header">
          <h1>Admins management</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        <section className="admins-section">
          <div className="admins-section-header">
            <div>
              <h2>Admins Lockers Management</h2>
              <p>
                View and manage all cabinets assigned to sub-admins.
              </p>
            </div>

            <button className="add-admin-btn" onClick={() => navigate("/add-admin")}>
  <FaPlus /> Add Admin
</button>

          </div>

          {/* Filters */}
          <div className="filters-row">
            <select className="filter-select">
              <option>All Status</option>
              <option>Active</option>
              <option>Maintenance</option>
              <option>Disconnected</option>
            </select>

            <select className="filter-select">
              <option>All Admins</option>
              <option>Sarah Johnson</option>
              <option>Mike Chen</option>
              <option>Lisa Rodriguez</option>
            </select>

            <select className="filter-select">
              <option>All Regions</option>
              <option>Downtown</option>
              <option>University Campus</option>
              <option>Business District</option>
            </select>

            <button className="apply-filters-btn">
              <FaFilter /> Apply Filters
            </button>
          </div>

          {/* Table */}
          <div className="admins-table">
            <table>
              <thead>
                <tr>
                  <th>Cabinet Name</th>
                  <th>Location</th>
                  <th>Assigned Admin</th>
                  <th>Status</th>
                  <th>Ownership</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Cabinet-DT-001</strong>
                    <p className="subtext">4 Scooters, 4 Bikes</p>
                  </td>
                  <td>
                    <strong>Downtown Plaza</strong>
                    <p className="subtext">Main Street & 5th Ave</p>
                  </td>
                  <td>
                    <div className="admin-info">
                      <img
                        src="https://randomuser.me/api/portraits/women/44.jpg"
                        alt="Sarah Johnson"
                      />
                      <div>
                        <strong>Sarah Johnson</strong>
                        <p>sarah@company.com</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge active">● Active</span>
                  </td>
                  <td>Assigned to Admin</td>
                  <td>
                    <span className="action view">View</span>
                    <span className="action remove">Remove</span>
                  </td>
                </tr>

                <tr>
                  <td>
                    <strong>Cabinet-UN-002</strong>
                    <p className="subtext">4 Scooters, 4 Bikes</p>
                  </td>
                  <td>
                    <strong>University Campus</strong>
                    <p className="subtext">Student Center</p>
                  </td>
                  <td>
                    <div className="admin-info">
                      <img
                        src="https://randomuser.me/api/portraits/men/45.jpg"
                        alt="Mike Chen"
                      />
                      <div>
                        <strong>Mike Chen</strong>
                        <p>mike@company.com</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge maintenance">
                      ● Maintenance
                    </span>
                  </td>
                  <td>Assigned to Admin</td>
                  <td>
                    <span className="action view">View</span>
                    <span className="action remove">Remove</span>
                  </td>
                </tr>

                <tr>
                  <td>
                    <strong>Cabinet-BD-003</strong>
                    <p className="subtext">4 Scooters, 4 Bikes</p>
                  </td>
                  <td>
                    <strong>Business District</strong>
                    <p className="subtext">Corporate Plaza</p>
                  </td>
                  <td>
                    <div className="admin-info">
                      <img
                        src="https://randomuser.me/api/portraits/women/68.jpg"
                        alt="Lisa Rodriguez"
                      />
                      <div>
                        <strong>Lisa Rodriguez</strong>
                        <p>lisa@company.com</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge disconnected">
                      ● Disconnected
                    </span>
                  </td>
                  <td>Assigned to Admin</td>
                  <td>
                    <span className="action view">View</span>
                    <span className="action remove">Remove</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Admins;
