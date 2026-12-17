import { hasInvalidSingleLineText } from "@/lib/text/validate-text";
import { projectLimits } from "./limits";

export const CUSTOM_BUDGET_PREFIX = "usd:custom:";

export const projectBudgetRanges = [
  { id: "usd:0-499", label: "$0–$499", summary: "USD 0–499" },
  { id: "usd:500-999", label: "$500–$999", summary: "USD 500–999" },
  { id: "usd:1000-2499", label: "$1,000–$2,499", summary: "USD 1,000–2,499" },
  { id: "usd:2500-4999", label: "$2,500–$4,999", summary: "USD 2,500–4,999" },
  { id: "usd:5000-9999", label: "$5,000–$9,999", summary: "USD 5,000–9,999" },
  { id: "usd:10000-plus", label: "$10,000+", summary: "USD 10,000+" },
] as const;

export function isValidProjectBudget(value: string): boolean {
  if (
    value.length > projectLimits.budget
    || hasInvalidSingleLineText(value)
  ) {
    return false;
  }

  if (value.startsWith(CUSTOM_BUDGET_PREFIX)) {
    return /^\d{1,8}$/.test(value.slice(CUSTOM_BUDGET_PREFIX.length));
  }

  if (value.startsWith("usd:")) {
    return projectBudgetRanges.some((range) => range.id === value);
  }

  // Existing free-text budgets remain compatible with saved drafts.
  return true;
}

export function formatProjectBudget(value: string): string {
  if (!isValidProjectBudget(value)) return "";

  const range = projectBudgetRanges.find((range) => range.id === value);
  if (range) return range.summary;

  if (value.startsWith(CUSTOM_BUDGET_PREFIX)) {
    const amount = Number(value.slice(CUSTOM_BUDGET_PREFIX.length));
    return `USD ${new Intl.NumberFormat("en-US").format(amount)}`;
  }

  return value.trim();
}
