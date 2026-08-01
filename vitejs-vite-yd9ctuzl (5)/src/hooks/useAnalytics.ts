import { useMemo } from "react";
import { useExpenses } from "../context/ExpenseContext";

import {
  getMonthlyExpenses,
  getCategoryExpenses,
  getWeeklyExpenses,
  getTopCategory,
} from "../services/analytics";

export function useAnalytics() {
  const { expenses } = useExpenses();

  return useMemo(
    () => ({
      monthlyData: getMonthlyExpenses(expenses),
      categoryData: getCategoryExpenses(expenses),
      weeklyData: getWeeklyExpenses(expenses),
      topCategory: getTopCategory(expenses),
    }),
    [expenses]
  );
}