import type { Expense } from "../types/expense";

export interface MonthlyExpense {
  month: string;
  total: number;
}

export interface CategoryExpense {
  category: string;
  total: number;
}

export interface WeeklyExpense {
  day: string;
  total: number;
}

// Monthly totals
export function getMonthlyExpenses(
  expenses: Expense[]
): MonthlyExpense[] {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const totals = new Array(12).fill(0);

  expenses.forEach((expense) => {
    const month = new Date(expense.date).getMonth();
    totals[month] += expense.amount;
  });

  return months.map((month, index) => ({
    month,
    total: totals[index],
  }));
}

// Category totals
export function getCategoryExpenses(
  expenses: Expense[]
): CategoryExpense[] {
  const map = new Map<string, number>();

  expenses.forEach((expense) => {
    map.set(
      expense.category,
      (map.get(expense.category) || 0) + expense.amount
    );
  });

  return Array.from(map.entries()).map(
    ([category, total]) => ({
      category,
      total,
    })
  );
}

// Weekly totals
export function getWeeklyExpenses(
  expenses: Expense[]
): WeeklyExpense[] {
  const days = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  const totals = new Array(7).fill(0);

  expenses.forEach((expense) => {
    const day = new Date(expense.date).getDay();
    totals[day] += expense.amount;
  });

  return days.map((day, index) => ({
    day,
    total: totals[index],
  }));
}

// Highest spending category
export function getTopCategory(expenses: Expense[]) {
  const categories = getCategoryExpenses(expenses);

  return (
    categories.sort((a, b) => b.total - a.total)[0] || null
  );
}