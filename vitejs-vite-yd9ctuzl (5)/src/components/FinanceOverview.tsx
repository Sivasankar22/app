import { Wallet, TrendingUp } from "lucide-react";
import { useExpenseSummary } from "../hooks/useExpenseSummary";
import { formatCurrency } from "../utils/helpers";

export default function FinanceOverview() {
  const {
    salary,
    monthlyExpense,
    availableBalance,
  } = useExpenseSummary();

  const percentage =
    salary > 0
      ? Math.min((monthlyExpense / salary) * 100, 100)
      : 0;

  return (
    <section className="finance-overview">
      <div className="finance-top">
        <div>
          <h2>Finance Overview</h2>
          <p>
            Track your monthly spending and available balance.
          </p>
        </div>

        <div className="finance-icon">
          <Wallet size={34} />
        </div>
      </div>

      <div className="finance-values">
        <div>
          <span>Monthly Salary</span>
          <h3>{formatCurrency(salary)}</h3>
        </div>

        <div>
          <span>Available Balance</span>
          <h3>{formatCurrency(availableBalance)}</h3>
        </div>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="finance-footer">
        <p>
          Spent this month:
          <strong> {formatCurrency(monthlyExpense)}</strong>
        </p>

        <div className="finance-status">
          <TrendingUp size={18} />
          <span>{percentage.toFixed(0)}% Used</span>
        </div>
      </div>
    </section>
  );
}