import { useExpenses } from "../context/ExpenseContext";
import { getToday } from "../utils/date";

export function useExpenseSummary() {
  const { expenses, salary } = useExpenses();

  // Today's date in YYYY-MM-DD format
  const today = getToday();

  // Current date object for month/year calculations
  const now = new Date();

  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Today's Expense
  const todayExpense = expenses
    .filter((expense) => expense.date === today)
    .reduce((sum, expense) => sum + expense.amount, 0);

  // Monthly Expense
  const monthlyExpense = expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, expense) => sum + expense.amount, 0);

  // Total Expense
  const totalExpense = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  // Available Balance
  const availableBalance = salary.amount - monthlyExpense;

  return {
    salary: salary.amount,
    todayExpense,
    monthlyExpense,
    totalExpense,
    availableBalance,
    totalTransactions: expenses.length,
  };
}