import {
  Search,
  FolderOpen,
  CreditCard,
  ArrowDownUp,
} from "lucide-react";

import { CATEGORIES, PAYMENT_METHODS } from "../utils/constants";
import type { SortOption } from "../hooks/useExpenseFilters";

interface FiltersProps {
  search: string;
  setSearch: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;

  payment: string;
  setPayment: (value: string) => void;

  sort: SortOption;
  setSort: (value: SortOption) => void;
}

export default function Filters({
  search,
  setSearch,
  category,
  setCategory,
  payment,
  setPayment,
  sort,
  setSort,
}: FiltersProps) {
  return (
    <section className="filters">

      {/* Search */}

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search category, notes or payment..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Filters */}

      <div className="filter-grid">

        <div className="filter-select">

          <FolderOpen size={18} />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>

            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

        </div>

        <div className="filter-select">

          <CreditCard size={18} />

          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
          >
            <option value="All">All Payments</option>

            {PAYMENT_METHODS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

        </div>

        <div className="filter-select">

          <ArrowDownUp size={18} />

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as SortOption)
            }
          >
            <option value="newest">Newest First</option>

            <option value="oldest">Oldest First</option>

            <option value="highest">Highest Amount</option>

            <option value="lowest">Lowest Amount</option>

          </select>

        </div>

      </div>

    </section>
  );
}