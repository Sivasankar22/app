import Card from "./common/Card";
import { useExpenseSummary } from "../hooks/useExpenseSummary";
import { formatCurrency } from "../utils/helpers";

import {
  Wallet,
  CalendarDays,
  IndianRupee,
  PiggyBank,
  Receipt,
  TrendingUp,
} from "lucide-react";

export default function SummaryCards() {
  const {
    salary,
    todayExpense,
    monthlyExpense,
    availableBalance,
    totalExpense,
    totalTransactions,
  } = useExpenseSummary();

  const cards = [
    {
      title: "Monthly Salary",
      value: formatCurrency(salary),
      subtitle: "Monthly Income",
      icon: Wallet,
      color: "salary",
    },
    {
      title: "Today's Expense",
      value: formatCurrency(todayExpense),
      subtitle: "Today's Spending",
      icon: CalendarDays,
      color: "today",
    },
    {
      title: "Monthly Expense",
      value: formatCurrency(monthlyExpense),
      subtitle: "Current Month",
      icon: IndianRupee,
      color: "expense",
    },
    {
      title: "Available Balance",
      value: formatCurrency(availableBalance),
      subtitle: "Remaining Budget",
      icon: PiggyBank,
      color: "balance",
    },
    {
      title: "Total Expense",
      value: formatCurrency(totalExpense),
      subtitle: "Overall Spending",
      icon: TrendingUp,
      color: "total",
    },
    {
      title: "Transactions",
      value: totalTransactions.toString(),
      subtitle: "Recorded Expenses",
      icon: Receipt,
      color: "transactions",
    },
  ];

  return (
    <section className="summary-grid fade-up">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card
            key={card.title}
            className={`summary-card ${card.color}`}
          >
            <div className="summary-top">
              <div className="summary-icon">
                <Icon size={28} />
              </div>

              <Receipt
                size={18}
                className="summary-arrow"
              />
            </div>

            <div className="summary-bottom">
              <h4>{card.title}</h4>

              <h2>{card.value}</h2>

              <p>{card.subtitle}</p>
            </div>
          </Card>
        );
      })}
    </section>
  );
}