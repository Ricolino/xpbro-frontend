import type { NewsCategory } from "@/features/news/api/newsApi";

const categoryStyles: Record<NewsCategory, string> = {
  Important: "border-rose-400/30 bg-rose-500/15 text-rose-200",
  Release: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
  Maintenance: "border-amber-400/30 bg-amber-500/15 text-amber-200",
};

interface NewsBadgeProps {
  category: NewsCategory;
}

export const NewsBadge = ({ category }: NewsBadgeProps) => (
  <span
    className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${categoryStyles[category]}`}
  >
    {category}
  </span>
);
