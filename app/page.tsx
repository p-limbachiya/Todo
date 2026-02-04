 "use client";

import { TodoApp } from "../components/TodoApp";

export default function Home() {
  // Keep the page as a thin composition layer that simply renders the main app.
  return <TodoApp />;
}
