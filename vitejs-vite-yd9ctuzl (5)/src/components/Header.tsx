import { Wallet, Moon, Sun, CalendarDays } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="app-header fade-up">
      <div className="header-content">
        <div className="header-left">
          <div className="logo-box">
            <Wallet size={34} />
          </div>

          <div>
            <h1>Daily Expense Tracker</h1>

            <p>Track • Analyze • Save Smarter</p>
          </div>
        </div>

        <div className="header-right">
          <div className="header-date">
            <CalendarDays size={18} />

            <span>{today}</span>
          </div>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
          >
            {theme === "light" ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}