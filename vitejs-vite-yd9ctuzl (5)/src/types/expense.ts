export interface Expense {
  id: string;
  amount: number;
  category: string;
  paymentMethod: string;
  date: string;
  notes: string;
  createdAt: number;
}

export interface NewExpense {
  amount: number;
  category: string;
  paymentMethod: string;
  date: string;
  notes: string;
}

export interface Salary {
  amount: number;
}

export interface ExpenseContextType {
  expenses: Expense[];
  salary: Salary;

  addExpense: (expense: NewExpense) => void;
  deleteExpense: (id: string) => void;
  updateExpense: (expense: Expense) => void;

  setSalary: (amount: number) => void;
  resetSalary: () => void;
}