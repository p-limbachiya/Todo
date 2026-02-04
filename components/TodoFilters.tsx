"use client";

type FilterValue = "all" | "active" | "completed";

type TodoFiltersProps = {
  filter: FilterValue;
  onFilterChange: (value: FilterValue) => void;
  remainingCount: number;
  hasCompleted: boolean;
  onClearCompleted: () => void;
};

export function TodoFilters({
  filter,
  onFilterChange,
  remainingCount,
  hasCompleted,
  onClearCompleted,
}: TodoFiltersProps) {
  const filters: { value: FilterValue; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <section
      className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 sm:flex-row sm:items-center sm:justify-between"
      aria-label="List controls"
    >
      <p>
        <span className="font-medium text-zinc-900 dark:text-zinc-50">
          {remainingCount}
        </span>{" "}
        task{remainingCount === 1 ? "" : "s"} remaining
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <div
          role="radiogroup"
          aria-label="Filter tasks"
          className="flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-700 dark:bg-zinc-800"
        >
          {filters.map(({ value, label }) => {
            const isActive = filter === value;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => onFilterChange(value)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-700 hover:bg-white hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-900"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClearCompleted}
          disabled={!hasCompleted}
          className="ml-auto rounded-full px-3 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:text-zinc-400 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:disabled:text-zinc-600"
        >
          Clear completed
        </button>
      </div>
    </section>
  );
}

