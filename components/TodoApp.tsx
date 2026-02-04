"use client";

import { useMemo, useState } from "react";
import { useTodos } from "../hooks/useTodos";
import { TodoInput } from "./TodoInput";
import { TodoList } from "./TodoList";
import { TodoFilters } from "./TodoFilters";

type FilterValue = "all" | "active" | "completed";

export function TodoApp() {
  const { todos, addTodo, updateTodo, toggleTodo, deleteTodo, clearCompleted } =
    useTodos();

  const [filter, setFilter] = useState<FilterValue>("all");

  const remainingCount = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos],
  );

  const hasCompleted = useMemo(
    () => todos.some((todo) => todo.completed),
    [todos],
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <main className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <header className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
              To‑Do List
            </h1>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              A small, simple place for your tasks.
            </p>
          </div>
          <span className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-100">
            {remainingCount} open
          </span>
        </header>

        <section className="space-y-4" aria-label="To-do manager">
          <TodoInput onAdd={addTodo} />

          <TodoList
            todos={todos}
            filter={filter}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />

          <TodoFilters
            filter={filter}
            onFilterChange={setFilter}
            remainingCount={remainingCount}
            hasCompleted={hasCompleted}
            onClearCompleted={clearCompleted}
          />
        </section>
      </main>
    </div>
  );
}

