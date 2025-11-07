import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../../components/Sidebar";
import { FaPlus } from "react-icons/fa";
import "./AddAdmin.css";

const AddAdmin = () => {
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate("/admins");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Admin created successfully!");
    navigate("/admins");
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="add-admin-main">
        <header className="add-admin-header">
          <h1>Add Admin</h1>
          <p>Manage your assigned smart locker</p>
        </header>

        <section className="add-admin-form-section">
          <form className="add-admin-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter full name" required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter phone number" required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Enter password" required />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm password"
                  required
                />
              </div>
            </div>

            <div className="assign-locker-wrapper">
              <button type="button" className="assign-locker-btn">
                <FaPlus /> Assign Locker
              </button>
            </div>

            <div className="form-actions">
              <button type="submit" className="create-admin-btn">
                <FaPlus /> Create Admin
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
};

export default AddAdmin;
