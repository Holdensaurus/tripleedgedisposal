"use client";

export function ClientBody({ children }: { children: React.ReactNode }) {
  return (
    <body className="antialiased bg-background min-h-screen" suppressHydrationWarning>
      {children}
    </body>
  );
}
