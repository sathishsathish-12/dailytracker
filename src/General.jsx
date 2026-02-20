import "./Settings.css";
import { useState } from "react";

export default function General() {
  const [currency, setCurrency] = useState("USD - US Dollar ($)");
    const handleSave = () => {
    alert("Settings saved: " + currency);

  //    const handleReset = () => {
  //   alert("All transactions reset!");
  // };
  };

  return (
    <div className="settings-page">

      {/* ===== General Settings ===== */}
      <div className="settings-card">
        <h2 className="title">General Settings</h2>
        <hr />

        <div className="form-group">
          <label>Currency</label>
          <p>Select your preferred currency</p>

          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option>USD - US Dollar ($)</option>
            <option>INR - Indian Rupee (₹)</option>
            <option>EUR - Euro (€)</option>
          </select>
        </div>

        <button className="btn save-btn"  onClick={handleSave}>
          Save Changes
        </button>
      </div>


      <div className="settings-card">
        <h2 className="danger-title">Danger Zone</h2>
        <hr />

        <button className="btn danger-btn" >
          Reset All Transactions
        </button>
      </div>

    </div>
  );
}
