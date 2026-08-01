import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import type {
  Expense,
  ExpenseContextType,
  NewExpense,
  Salary,
} from "../types/expense";

import { useLocalStorage } from "../hooks/useLocalStorage";

const ExpenseContext = createContext<ExpenseContextType | undefined>(
  undefined
);

interface ProviderProps {
  children: ReactNode;
}

export function ExpenseProvider({ children }: ProviderProps) {
  // Expenses
  const [expenses, setExpenses] = useLocalStorage<Expense[]>(
    "expenses",
    []
  );

  // Wallet Balance
  const [salary, setSalaryState] = useLocalStorage<Salary>(
    "salary",
    {
      amount: 0,
    }
  );

  // Add Money
  function setSalary(amount: number) {
    if (amount <= 0) return;

    setSalaryState((prev) => ({
      amount: prev.amount + amount,
    }));
  }

  // Reset Wallet
  function resetSalary() {
    setSalaryState({
      amount: 0,
    });
  }

  function addExpense(expense: NewExpense) {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      ...expense,
    };

    setExpenses((prev) => [...prev, newExpense]);
  }

  function deleteExpense(id: string) {
    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );
  }

  function updateExpense(updatedExpense: Expense) {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === updatedExpense.id
          ? updatedExpense
          : expense
      )
    );
  }

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        salary,
        addExpense,
        deleteExpense,
        updateExpense,
        setSalary,
        resetSalary,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);

  if (!context) {
    throw new Error(
      "useExpenses must be used inside ExpenseProvider"
    );
  }

  return context;
}