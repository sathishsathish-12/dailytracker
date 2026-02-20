import { useState } from "react";
import "./home.css";
import "./recursion.css";

import {
  FiGrid,
  FiList,
  FiCalendar,
  FiDownload,
  FiChevronLeft,
  FiPlus
} from "react-icons/fi";

export default function Home() {

  const days = [
    "30 JAN","31 JAN","1 FEB","2 FEB","3 FEB","4 FEB",
    "5 FEB","6 FEB","7 FEB","8 FEB","9 FEB",
    "10 FEB","11 FEB","12 FEB","13 FEB",
    "14 FEB","15 FEB","16 FEB","17 FEB"
  ];

  const [activeTab, setActiveTab] = useState("daily");
  const [viewType, setViewType] = useState("grid");

  return (
    <div className="main2">
      <div className="db">

        <div className="db_t">

         
          <div className="db_i">
            <div
              className={`db_box ${viewType === "grid" ? "on" : ""}`}
              onClick={() => setViewType("grid")}
            >
              <FiGrid/>
            </div>

            <div
              className={`db_box ${viewType === "list" ? "on" : ""}`}
              onClick={() => setViewType("list")}
            >
              <FiList/>
            </div>
          </div>

        
          <div className="db_sw">
            <button
              className={`db_btn ${activeTab === "daily" ? "on" : ""}`}
              onClick={() => setActiveTab("daily")}
            >
              Daily
            </button>

            <button
              className={`db_btn ${activeTab === "recurring" ? "on" : ""}`}
              onClick={() => setActiveTab("recurring")}
            >
              Recurring
            </button>
          </div>

        </div>

    

        {activeTab === "daily" && viewType === "grid" && (
          <>
            <div className="db_card">

              <div className="db_head">
                <div className="db_date">
                  <FiCalendar/>
                  <span>Dec 20 - Feb 17</span>
                </div>

                <button className="db_exp">
                  <FiDownload/> Export
                </button>
              </div>

              <div className="db_chart">
                <div className="db_prev">
                  <FiChevronLeft/>
                </div>

                <div className="db_days">
                  {days.map((d,i)=>(
                    <div key={i} className={`db_d ${d==="16 FEB"?"act":""}`}>
                      <div className="db_bar">
                        <span className="gr"></span>
                        <span className="rd"></span>
                      </div>
                      <small>{d}</small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="db_sum">
                <h3>Monday, February 16, 2026</h3>

                <div className="db_row">
                  <div className="db_in">
                    <span className="dot gr"></span>
                    <div>
                      <p>Income</p>
                      <h4>$0</h4>
                    </div>
                  </div>

                  <div className="db_ex">
                    <div>
                      <p>Expense</p>
                      <h4>$0</h4>
                    </div>
                    <span className="dot rd"></span>
                  </div>
                </div>
              </div>

              <div className="db_leg">
                <span><span className="dot gr"></span> Income</span>
                <span><span className="dot rd"></span> Expense</span>
              </div>

            </div>

            <div className="db_empty">
              <div className="db_ic">$</div>
              <h2>No Transactions</h2>
              <p>
                Start tracking your expenses and income to get insights
                into your financial habits.
              </p>
            </div>

            <button className="db_fab">
              <FiPlus/>
            </button>
          </>
        )}


        {activeTab === "daily" && viewType === "list" && (
          <TransactionsPage />
        )}

     

        {activeTab === "recurring" && <RecurringPage />}

      </div>
    </div>
  );
}


function TransactionsPage() {
  return (
    <div className="tr_wrapper">

      <div className="tr_head">
        <div>
          <h2>Transactions</h2>
          <p>0 transactions</p>
        </div>

        <button className="tr_filter">
          Filters
        </button>
      </div>

      <div className="tr_empty">
        <div className="tr_icon">🧾</div>
        <h3>No transactions found</h3>
        <p>Try adjusting your filters</p>
      </div>

    </div>
  );
}

function RecurringPage() {
  return (
    <>
      <div className="rec_card_dark">
        <div className="rec_top">
          <h4>Total Outstanding</h4>
          <h1>$0.00</h1>
        </div>

        <div className="rec_divider" />

        <div className="rec_stats">
          <div>
            <p>Monthly</p>
            <h4>$0.00</h4>
          </div>

          <div>
            <p>Interest</p>
            <h4 className="green">$0.00</h4>
          </div>

          <div>
            <p>Active</p>
            <h4>0</h4>
          </div>

          <div>
            <p>Progress</p>
            <h4 className="orange">0%</h4>
          </div>
        </div>
      </div>

      <div className="rec_empty">
        <div className="rec_icon">📅</div>
        <h2>No Recurring Expenses</h2>
        <p>Add subscriptions, bills & EMIs to track them here.</p>
      </div>
    </>
  );
}
