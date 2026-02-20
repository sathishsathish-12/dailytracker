import './plans.css'
import { TfiCrown } from "react-icons/tfi";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { FaCheck, FaTimes } from "react-icons/fa";

export default function Plans() {
  return (
    <>
      <div className="plans-container">

        <div className="pro-card">
          <button className="badge">Best Value</button>

          <div className="pro-content">
            <div className="pro-header">
              <button className="crown-btn"><TfiCrown /></button>
              <div>
                <h2>Pro Plan</h2>
                <p>Everything you need</p>
              </div>
            </div>

            <h1 className="price">$12<sub>/year</sub></h1>
            <p>
              Just <span className="monthly-price">$1/month</span>
            </p>

            <div className="features">
              {[1,2,3,4,5].map((_, i) => (
                <div className="feature" key={i}>
                  <span className="feature-icon">
                    <IoIosCheckmarkCircle />
                  </span>
                  <div>
                    <h4>AI-Powered Insights</h4>
                    <p>Weekly analysis of your spending patterns</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="trial-section">
              <button className="trial-button">
                Start 7-Day Free Trial
                <span className="arrow">→</span>
              </button>

              <p className="trial-note">
                Cancel anytime • No questions asked
              </p>
            </div>
          </div>
        </div>

        <div className="free-card">
          <div className="free-header">
            <div>
              <h2>Free Plan</h2>
              <p>Basic tracking</p>
            </div>
            <h3>$0</h3>
          </div>

          <div className="free-body">
            <div className="free-item">
              <FaCheck className="free-icon icon-check" />
              <span>Basic expense tracking</span>
            </div>

            <div className="free-item">
              <FaCheck className="free-icon icon-check" />
              <span>Wallets & Categories</span>
            </div>

            <div className="free-item">
              <FaCheck className="free-icon icon-check" />
              <span>
                Export/Import <span className="light-text">(5/year)</span>
              </span>
            </div>

            <div className="free-item">
              <FaCheck className="free-icon icon-check" />
              <span>
                History <span className="light-text">(3 months)</span>
              </span>
            </div>

            <div className="free-item item-disabled">
              <FaTimes className="free-icon icon-cross" />
              <span>AI Insights</span>
            </div>

            <div className="free-item item-disabled">
              <FaTimes className="free-icon icon-cross" />
              <span>Investment Tracker</span>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
