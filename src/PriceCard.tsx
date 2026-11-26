import { useState, type ReactNode } from "react";

export interface PriceCardProps {
  /** Plan name. */
  plan: string;
  /** Price per month, in dollars. */
  price: string;
  /** Visual emphasis. */
  tone?: "plain" | "featured";
  children?: ReactNode;
}

/**
 * A pricing plan with an optional details section.
 * @category Marketing
 */
export function PriceCard({ plan, price, tone = "plain", children }: PriceCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`my-price my-price-${tone}`}>
      <strong>{plan}</strong>
      <span className="my-price-amount">${price}/month</span>
      {children && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Hide details" : "Show details"}
        </button>
      )}
      {open && <div>{children}</div>}
    </div>
  );
}
