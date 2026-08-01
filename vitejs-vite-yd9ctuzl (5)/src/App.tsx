import "./styles/global.css";
import "./styles/header.css";
import "./styles/dashboard.css";
import "./styles/cards.css";
import "./styles/summary.css";
import "./styles/form.css";
import "./styles/table.css";
import "./styles/filters.css";
import "./styles/charts.css";
import "./styles/wallet.css"; // ✅ New

import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import WalletCard from "./components/WalletCard"; // ✅ New

export default function App() {
  return (
    <div className="app">
      <div className="container">
        <Header />

        <WalletCard />

        <Dashboard />

        <ExpenseForm />

        <ExpenseList />
      </div>
    </div>
  );
}