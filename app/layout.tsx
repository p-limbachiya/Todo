import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "To-Do List",
  description: "A minimal, production-ready to-do list built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
