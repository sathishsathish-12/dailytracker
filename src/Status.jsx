import React from "react";
import "./status.css";
import {
  FaShoppingCart,
  FaSyncAlt,
  FaTv,
  FaFileInvoiceDollar,
  FaCreditCard,
  FaEllipsisH,
  FaRedo
} from "react-icons/fa";

export default function Status() {
  return (
    <div className="dashboardWrapper">

      <div className="topSummaryCard">
        <div className="topSummaryLeft">
          <p className="monthLabel">This Month</p>
          <h2 className="mainAmount">$0.00</h2>
          <p className="expenseLabel">Total Expenses</p>
        </div>

        <div className="percentageBadge">
          <span>↗ 0.0%</span>
        </div>

        <div className="summaryBottomRow">
          <div>
            <p className="miniLabel">Categories</p>
            <h4>0</h4>
          </div>
          <div>
            <p className="miniLabel">Daily Avg</p>
            <h4>$0.00</h4>
          </div>
          <div>
            <p className="miniLabel">Health</p>
            <h4 className="healthText">Poor</h4>
          </div>
        </div>
      </div>

      <div className="middleCardsContainer">

        <div className="totalSpentCard">
          <div className="cardTopRow">
            <div>
              <p className="cardTitle">Total Spent</p>
              <h3 className="cardAmount">$0.00</h3>
            </div>
            <div className="iconBox redBg">
              <FaShoppingCart />
            </div>
          </div>

          <div className="tabRow">
            <button className="tabBtn">Weekly</button>
            <button className="tabBtn activeTab">Monthly</button>
            <button className="tabBtn">Yearly</button>
            <button className="tabBtn">Custom</button>
          </div>

          <div className="emptyStateBox">
            <FaShoppingCart className="emptyIcon" />
            <p>No expenses yet</p>
          </div>
        </div>

        <div className="recurringCard">
          <div className="cardTopRow">
            <div>
              <p className="cardTitle">Monthly Recurring</p>
              <h3 className="cardAmount">$0.00</h3>
              <span className="activeBadge">● 0 active</span>
            </div>
            <div className="iconBox blueBg">
              <FaSyncAlt />
            </div>
          </div>

          <div className="recurringGrid">
            <div className="smallBox">
              <FaTv />
              <h4>0</h4>
              <p>Subscriptions</p>
            </div>
            <div className="smallBox">
              <FaFileInvoiceDollar />
              <h4>0</h4>
              <p>Bills</p>
            </div>
            <div className="smallBox">
              <FaCreditCard />
              <h4>0</h4>
              <p>EMIs</p>
            </div>
            <div className="smallBox">
              <FaEllipsisH />
              <h4>0</h4>
              <p>Other</p>
            </div>
          </div>

          <div className="emptyRecurring">
            <FaRedo className="emptyIcon" />
            <p>No recurring expenses</p>
            <span>Add subscriptions, bills or EMIs</span>
          </div>
        </div>

      </div>

      <div className="chartCard">
        <div className="chartHeader">
          <div>
            <p className="miniLabel">Year over Year</p>
            <h3>Spending Comparison</h3>
          </div>
          <div className="yearToggle">
            <button className="yearBtn activeYear">2025</button>
            <span>vs</span>
            <button className="yearBtn">2026</button>
          </div>
        </div>

        <div className="chartPlaceholder">
          Chart Area
        </div>

        <div className="chartLegend">
          <span>○ 2025</span>
          <span>● 2026</span>
        </div>
      </div>

    </div>
  );
}
