interface EmptyStateProps {
  title?: string;
  message?: string;
}

export const EmptyState = ({
  title = "Nothing to display",
  message = "No data is available.",
}: EmptyStateProps) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-8 text-center">
      <h2 className="mb-2 text-lg font-semibold text-white">
        {title}
      </h2>

      <p className="text-sm text-slate-400">
        {message}
      </p>
    </div>
  );
};
