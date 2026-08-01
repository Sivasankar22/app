import { useMemo, useState } from "react";
import { useExpenses } from "../context/ExpenseContext";

export type SortOption =
  | "newest"
  | "oldest"
  | "highest"
  | "lowest";

export function useExpenseFilters() {
  const { expenses } = useExpenses();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [payment, setPayment] = useState("All");
  const [sort, setSort] =
    useState<SortOption>("newest");

  const filteredExpenses = useMemo(() => {
    let filtered = [...expenses];

    // Search
    if (search.trim()) {
      const keyword = search.toLowerCase();

      filtered = filtered.filter((expense) =>
        expense.category.toLowerCase().includes(keyword) ||
        expense.paymentMethod.toLowerCase().includes(keyword) ||
        expense.notes.toLowerCase().includes(keyword)
      );
    }

    // Category
    if (category !== "All") {
      filtered = filtered.filter(
        (expense) => expense.category === category
      );
    }

    // Payment
    if (payment !== "All") {
      filtered = filtered.filter(
        (expense) =>
          expense.paymentMethod === payment
      );
    }

    // Sorting
    switch (sort) {
      case "highest":
        filtered.sort(
          (a, b) => b.amount - a.amount
        );
        break;

      case "lowest":
        filtered.sort(
          (a, b) => a.amount - b.amount
        );
        break;

      case "oldest":
        filtered.sort(
          (a, b) =>
            new Date(a.date).getTime() -
            new Date(b.date).getTime()
        );
        break;

      default:
        filtered.sort(
          (a, b) =>
            new Date(b.date).getTime() -
            new Date(a.date).getTime()
        );
    }

    return filtered;
  }, [expenses, search, category, payment, sort]);

  return {
    filteredExpenses,

    search,
    setSearch,

    category,
    setCategory,

    payment,
    setPayment,

    sort,
    setSort,
  };
}