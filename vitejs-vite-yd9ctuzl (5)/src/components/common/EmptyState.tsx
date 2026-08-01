import { ReceiptText } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "No expenses yet",
  description = "Start by adding your first expense.",
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <ReceiptText size={64} className="empty-icon" />

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  );
}