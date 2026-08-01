import {
  ReceiptText,
  ListChecks,
} from "lucide-react";

import { useExpenseFilters } from "../hooks/useExpenseFilters";
import Filters from "./Filters";
import ExpenseItem from "./ExpenseItem";
import EmptyState from "./common/EmptyState";

export default function ExpenseList() {
  const {
    filteredExpenses,
    search,
    setSearch,
    category,
    setCategory,
    payment,
    setPayment,
    sort,
    setSort,
  } = useExpenseFilters();

  return (
    <section className="transactions-card fade-up">

      {/* Header */}

      <div className="transactions-header">

        <div className="transactions-title">

          <div className="transactions-logo">
            <ReceiptText size={30} />
          </div>

          <div>
            <h2>Recent Transactions</h2>
            <p>
              Manage and review your expenses
            </p>
          </div>

        </div>

        <div className="transactions-count">

          <ListChecks size={18} />

          {filteredExpenses.length} Records

        </div>

      </div>

      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        payment={payment}
        setPayment={setPayment}
        sort={sort}
        setSort={setSort}
      />

      <div className="table-container">

        <table className="expense-table">

          <thead>

            <tr>

              <th>Date</th>

              <th>Category</th>

              <th>Payment</th>

              <th>Notes</th>

              <th>Amount</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredExpenses.length === 0 ? (

              <tr>

                <td colSpan={6}>

                  <EmptyState
                    title="No expenses found"
                    description="Try changing your search or add a new expense."
                  />

                </td>

              </tr>

            ) : (

              filteredExpenses.map((expense) => (

                <ExpenseItem
                  key={expense.id}
                  expense={expense}
                />

              ))

            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}