"use client";

import { useCallback, useState } from "react";
import type { Todo } from "../types/todo";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
};

export function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const handleToggle = useCallback(() => {
    onToggle(todo.id);
  }, [onToggle, todo.id]);

  const handleDelete = useCallback(() => {
    onDelete(todo.id);
  }, [onDelete, todo.id]);

  const startEditing = useCallback(() => {
    setDraft(todo.title);
    setIsEditing(true);
  }, [todo.title]);

  const cancelEditing = useCallback(() => {
    setDraft(todo.title);
    setIsEditing(false);
  }, [todo.title]);

  const commitEdit = useCallback(() => {
    const trimmed = draft.trim();
    if (!trimmed) {
      // If cleared while editing, delete the task
      onDelete(todo.id);
    } else if (trimmed !== todo.title) {
      onUpdate(todo.id, trimmed);
    }
    setIsEditing(false);
  }, [draft, onDelete, onUpdate, todo.id, todo.title]);

  return (
    <li className="group flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          className="flex h-5 w-5 items-center justify-center rounded-full border border-zinc-300 transition-colors group-hover:border-indigo-500 dark:border-zinc-700"
          aria-label={todo.completed ? "Mark as incomplete" : "Mark as completed"}
        >
          {todo.completed && (
            <span className="h-3 w-3 rounded-full bg-indigo-600" aria-hidden="true" />
          )}
        </button>

        {isEditing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                commitEdit();
              }
              if (e.key === "Escape") {
                e.preventDefault();
                cancelEditing();
              }
            }}
            className="flex-1 bg-transparent text-zinc-900 outline-none dark:text-zinc-50"
            aria-label="Edit task title"
          />
        ) : (
          <button
            type="button"
            onClick={startEditing}
            className={`flex-1 text-left outline-none ${
              todo.completed
                ? "text-zinc-400 line-through dark:text-zinc-500"
                : "text-zinc-900 dark:text-zinc-50"
            }`}
          >
            {todo.title}
          </button>
        )}
      </div>

      <div className="flex items-center gap-1">
        {!isEditing && (
          <button
            type="button"
            onClick={startEditing}
            className="rounded-md px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Edit
          </button>
        )}
        <button
          type="button"
          onClick={handleDelete}
          className="rounded-md px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-rose-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

