import { ReactNode } from "react";
import { Sidebar } from "../components/Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="ml-72 flex-1">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
