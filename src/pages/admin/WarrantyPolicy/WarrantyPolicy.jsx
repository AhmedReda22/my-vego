import React, { useState } from "react";
import "./WarrantyPolicy.css";
import { FaSave } from "react-icons/fa";
import Sidebar from "../../../components/Sidebar";

const WarrantyPolicy = () => {
  const [warranty, setWarranty] = useState(
`Our comprehensive warranty policy ensures customer satisfaction and product reliability.
This warranty covers manufacturing defects and material failures under normal usage conditions.
Coverage Period: 12 Months from purchase date.
What is Covered:
- Manufacturing defects
- Material or workmanship issues
- Functional failures under normal use

What is Not Covered:
- Damage caused by misuse or accidents
- Unauthorized modifications or repairs
- Normal wear and tear
- Consumable parts

Claim Process:
1. Contact customer service within the warranty period.
2. Provide proof of purchase and product details.
3. Follow instructions provided by our support team.`
  );

  const handleSave = () => {
    console.log("Saved Warranty Policy:", warranty);
  };

  return (
    <div className="warranty-dashboard">
      <Sidebar />

      <main className="warranty-main">
        <header className="warranty-header">
          <h1>Warranty Policy</h1>
          <p>Manage and configure your product warranty information</p>
        </header>

        <section className="warranty-card">
          <h2>Edit Warranty Policy</h2>
          <p className="subtitle">Update your warranty terms and usage conditions</p>

          <label className="warranty-label">Warranty Policy Content</label>

          <textarea
            className="warranty-textarea"
            value={warranty}
            onChange={(e) => setWarranty(e.target.value)}
          />

          <div className="actions">
            <button className="cancel-btn">Cancel</button>
            <button className="save-btn" onClick={handleSave}>
              <FaSave /> Save Policy
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default WarrantyPolicy;
