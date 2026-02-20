import "./Wallets.css";
import { FiPlus, FiRepeat, FiCreditCard } from "react-icons/fi";


export default function Wallets() {
  return (
    <div className="walletPageWrapper">

      <div className="walletTopCard">
        <button className="addWalletBtn">
          <FiPlus className="btnIcon" />
          Add Wallet
        </button>

        <button className="transferBtn">
          <FiRepeat className="btnIcon" />
          Transfer
        </button>
      </div>

      <div className="walletMainCard">
        <div className="walletEmptyState">
          <FiCreditCard className="walletIcon" />
          <h3>No wallets</h3>
          <p>Get started by creating a new wallet.</p>
          <button className="centerAddBtn">Add Wallet</button>
        </div>
      </div>

    </div>
  );
}
