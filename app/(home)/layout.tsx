import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <main className="max-w-9xl py-6 h-dvh mx-auto px-4">{children}</main>
    </div>
  );
}
