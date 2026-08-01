import { useState } from "react";
import {
  PlusCircle,
  IndianRupee,
  FolderOpen,
  CreditCard,
  CalendarDays,
  NotebookPen,
  Save,
} from "lucide-react";

import { useExpenses } from "../context/ExpenseContext";
import { getToday } from "../utils/date";

export default function ExpenseForm() {
  const { addExpense } = useExpenses();

  const today = getToday();

  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    paymentMethod: "Cash",
    date: today,
    notes: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (
      !formData.amount ||
      !formData.category ||
      !formData.date
    ) {
      alert("Please fill all required fields.");
      return;
    }

    addExpense({
      amount: Number(formData.amount),
      category: formData.category,
      paymentMethod: formData.paymentMethod,
      date: formData.date,
      notes: formData.notes,
    });

    setFormData({
      amount: "",
      category: "",
      paymentMethod: "Cash",
      date: today,
      notes: "",
    });
  }

  return (
    <section className="expense-card fade-up">

      {/* Header */}

      <div className="expense-header">

        <div className="expense-title">

          <div className="expense-logo">
            <PlusCircle size={32} />
          </div>

          <div>
            <h2>Add New Expense</h2>
            <p>Track every expense with complete details</p>
          </div>

        </div>

      </div>

      <form onSubmit={handleSubmit}>

        <div className="expense-grid">

          {/* Amount */}

          <div className="form-group">

            <label>
              <IndianRupee size={16} />
              Amount
            </label>

            <input
              type="number"
              name="amount"
              placeholder="Enter amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />

          </div>

          {/* Category */}

          <div className="form-group">

            <label>
              <FolderOpen size={16} />
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Category
              </option>

              <option>Food</option>
              <option>Shopping</option>
              <option>Transport</option>
              <option>Rent</option>
              <option>Support</option>
              <option>Father</option>
              <option>Siva</option>
              <option>Chintu</option>
              <option>Other</option>

            </select>

          </div>

          {/* Payment */}

          <div className="form-group">

            <label>
              <CreditCard size={16} />
              Payment Method
            </label>

            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
              <option>Net Banking</option>
            </select>

          </div>

          {/* Date */}

          <div className="form-group">

            <label>
              <CalendarDays size={16} />
              Date
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

          </div>

          {/* Notes */}

          <div className="form-group full-width">

            <label>
              <NotebookPen size={16} />
              Notes
            </label>

            <textarea
              name="notes"
              placeholder="Example: Lunch with friends..."
              value={formData.notes}
              onChange={handleChange}
            />

          </div>

        </div>

        <div className="expense-footer">

          <button
            type="submit"
            className="save-expense-btn"
          >

            <Save size={18} />

            Save Expense

          </button>

        </div>

      </form>

    </section>
  );
}