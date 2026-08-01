import FinanceOverview from "./FinanceOverview";
import SummaryCards from "./SummaryCards";

export default function Dashboard() {
  return (
    <section className="dashboard">
      <FinanceOverview />

      <SummaryCards />
    </section>
  );
}