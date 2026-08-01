import { useState } from "react";
import {
  Wallet,
  IndianRupee,
  PlusCircle,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

import { useExpenses } from "../context/ExpenseContext";

export default function WalletCard() {
  const {
    salary,
    setSalary,
    resetSalary,
  } = useExpenses();

  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const amount = Number(value);

    if (amount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    setSalary(amount);

    setValue("");
  }

  function handleReset() {
    const confirmed = window.confirm(
      "Reset your wallet balance?"
    );

    if (!confirmed) return;

    resetSalary();
  }

  return (
    <section className="wallet-card fade-up">
      {/* Header */}

      <div className="wallet-top">

        <div className="wallet-title">

          <div className="wallet-logo">
            <Wallet size={34} />
          </div>

          <div>

            <h2>Wallet Balance</h2>

            <p>
              Manage your available funds
            </p>

          </div>

        </div>

        <div className="wallet-status">

          <CheckCircle2 size={18} />

          Active

        </div>

      </div>

      {/* Balance */}

      <div className="wallet-balance">

        <span>Current Balance</span>

        <h1>
          ₹{salary.amount.toLocaleString("en-IN")}
        </h1>

        <div className="wallet-progress">

          <div className="wallet-progress-bar" />

        </div>

        <small>
          Wallet Ready
        </small>

      </div>

      {/* Add Funds */}

      <div className="wallet-section-title">

        Add Funds

      </div>

      <form
        className="wallet-form"
        onSubmit={handleSubmit}
      >

        <div className="wallet-input">

          <IndianRupee size={20} />

          <input
            type="number"
            placeholder="Enter amount"
            value={value}
            onChange={(e) =>
              setValue(e.target.value)
            }
          />

        </div>

        <button
          type="submit"
          className="wallet-add-btn"
        >

          <PlusCircle size={18} />

          Add Money

        </button>

      </form>

      {/* Footer */}

      <div className="wallet-footer">

        <button
          type="button"
          className="wallet-reset-btn"
          onClick={handleReset}
        >

          <RotateCcw size={18} />

          Reset Wallet

        </button>

      </div>
    </section>
  );
}