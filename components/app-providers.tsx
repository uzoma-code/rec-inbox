"use client";

import { AuthProvider } from "./auth-provider";
import { RecsProvider } from "./recs-provider";
import { RequireAuth } from "./require-auth";

export function AppProviders({
  children,
  hasDatabase,
}: {
  children: React.ReactNode;
  hasDatabase: boolean;
}) {
  return (
    <AuthProvider hasDatabase={hasDatabase}>
      <RecsProvider hasDatabase={hasDatabase}>
        <RequireAuth>{children}</RequireAuth>
      </RecsProvider>
    </AuthProvider>
  );
}
