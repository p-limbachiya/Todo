export default function Home() {
  return (
    // Composition-only: delegate all behavior to the TodoApp client component.
    // This keeps the page as a simple layout shell that is easy to reason about and test.
    <>{/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
      {/* @ts-expect-error Async Server Component cannot type narrow client component here */}
      <TodoAppWrapper />
    </>
  );
}

function TodoAppWrapper() {
  // Import inside a wrapper to keep the default export lean and avoid mixing concerns.
  // This component is marked as a client component inside `TodoApp` itself.
  // Using a wrapper avoids bringing client-specific logic into the server component directly.
  const { TodoApp } = require("../components/TodoApp") as typeof import("../components/TodoApp");
  return <TodoApp />;
}
