import React from "react";
import "./profile.css";
import {
  FaReceipt,
  FaChartLine,
  FaFire,
  FaCalendarAlt,
  FaCog,
  FaCrown
} from "react-icons/fa";

export default function Profile() {
  return (
    <div className="profile-wrapper">

      {/* Profile Card */}
      <div className="profile-card">
        <div className="avatar">AS</div>
        <div>
          <h2>Adhi Sathish</h2>
          <p className="email">sathishadhi0@gmail.com</p>
          <p className="member">Member since February 2026</p>
        </div>
      </div>

      {/* Activity Card */}
      <div className="activity-card">
        <h3>Expense Tracking Activity</h3>
        <p className="sub">
          Your transaction history over the past year
        </p>

        <div className="graph-body">
          <div className="days">
            <span>Mon</span>
            <span></span>
            <span>Wed</span>
            <span></span>
            <span>Fri</span>
          </div>

          <div className="boxes">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className="box"></div>
            ))}
          </div>
        </div>

        <div className="legend">
          <span>Less</span>
          <div className="lbox light"></div>
          <div className="lbox l1"></div>
          <div className="lbox l2"></div>
          <div className="lbox l3"></div>
          <span>More</span>
        </div>

        <hr />

        <p className="tracked">
          <strong>0</strong> days tracked in the last year
        </p>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat-card">
          <div className="icon blue"><FaReceipt /></div>
          <h2>0</h2>
          <p>Total Transactions</p>
        </div>

        <div className="stat-card">
          <div className="icon green"><FaChartLine /></div>
          <h2>0</h2>
          <p>Active Days</p>
        </div>

        <div className="stat-card">
          <div className="icon orange"><FaFire /></div>
          <h2>0</h2>
          <p>Longest Streak</p>
        </div>

        <div className="stat-card">
          <div className="icon purple"><FaCalendarAlt /></div>
          <h2>0</h2>
          <p>Avg per Active Day</p>
        </div>
      </div>

      {/* Settings */}
      <div className="settings-card">
        <div className="setting-row">
          <div className="setting-left">
            <div className="sicon gray"><FaCog /></div>
            <div>
              <h4>General Settings</h4>
              <p>Currency and preferences</p>
            </div>
          </div>
          <span className="arrow">›</span>
        </div>

        <hr />

        <div className="setting-row">
          <div className="setting-left">
            <div className="sicon mint"><FaCrown /></div>
            <div>
              <h4>Subscription</h4>
              <p>Manage your plan</p>
            </div>
          </div>
          <span className="arrow">›</span>
        </div>
      </div>

    </div>
  );
}
