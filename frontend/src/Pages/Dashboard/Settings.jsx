import React, { useState, useEffect } from "react";
import "./Settings.css";

function Settings() {

  /* LOAD SAVED SETTINGS */
  const saved = JSON.parse(localStorage.getItem("uiSettings")) || {};

  const [fontSize, setFontSize] = useState(saved.fontSize || "medium");

  /* APPLY SETTINGS */
  useEffect(() => {

    const classString = `font-${fontSize} density-compact`;
    document.body.className = classString;

    localStorage.setItem("uiSettings",
      JSON.stringify({
        fontSize,
        density: "compact"
      })
    );

  }, [fontSize]);


  return (
    <div className="settings">

      <h2>Settings</h2>

      {/* APPEARANCE */}
      <div className="card">
        <h3>Appearance</h3>

        <label>Font Size</label>
        <select value={fontSize} onChange={(e) => setFontSize(e.target.value)}>
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>

        <label>Layout Density</label>
        <input value="Compact Mode Enabled" disabled />
      </div>


      {/* SECURITY */}
      <div className="card">
        <h3>Security</h3>

        <h4>Change Password</h4>

        <div className="passwordGroup">
          <input type="password" placeholder="Current Password" />
          <input type="password" placeholder="New Password" />
          <input type="password" placeholder="Confirm Password" />
        </div>

        <button className="primary">Update Password</button>
        <button className="danger">Logout From All Devices</button>
      </div>

    </div>
  );
}

export default Settings;