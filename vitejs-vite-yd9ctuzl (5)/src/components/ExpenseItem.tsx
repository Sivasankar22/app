import { formatCurrency, formatDate } from "../utils/helpers";
import { useExpenses } from "../context/ExpenseContext";
import type { Expense } from "../types/expense";

interface ExpenseItemProps {
  expense: Expense;
}

export default function ExpenseItem({
  expense,
}: ExpenseItemProps) {
  const { deleteExpense } = useExpenses();

  return (
    <tr>
      <td>{formatDate(expense.date)}</td>

      <td>{expense.category}</td>

      <td>{expense.paymentMethod}</td>

      <td>{expense.notes || "-"}</td>

      <td className="amount-cell">
        {formatCurrency(expense.amount)}
      </td>

      <td>
        <button
          className="delete-btn"
          onClick={() => deleteExpense(expense.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}