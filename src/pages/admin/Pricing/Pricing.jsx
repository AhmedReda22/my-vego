import React from "react";
import Sidebar from "../../../components/Sidebar";
import "./Pricing.css";

const Pricing = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="pricing-main">
        <header>
          <h1>Pricing</h1>
          <p>Manage your assigned smart locker cabinets</p>
        </header>

        <div className="pricing-card">
          <h2>Base Pricing</h2>
          <div className="form-grid-pricing">
            <div className="form-group">
              <label htmlFor="price-hour">Price per Hour ($)</label>
              <input type="text" id="price-hour" defaultValue="25.00" />
            </div>
            <div className="form-group">
              <label htmlFor="daily-package">Daily Package Price ($)</label>
              <input type="text" id="daily-package" defaultValue="180.00" />
            </div>
            <div className="form-group">
              <label htmlFor="weekly-package">Weekly Package Price ($)</label>
              <input type="text" id="weekly-package" defaultValue="1200.00" />
            </div>
            <div className="form-group full-width">
              <label htmlFor="commission-rate">Commission Rate (%)</label>
              <input type="text" id="commission-rate" defaultValue="15" />
              <p className="help-text">
                Super Admin commission from each Sub-Admin
              </p>
            </div>
          </div>

          <div className="form-actions">
            <button className="save-changes-btn">Save Changes</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pricing;
