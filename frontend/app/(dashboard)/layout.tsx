"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import Sidebar from "@/components/dashboard/sidebar";
import Header from "@/components/dashboard/header";
import Footer from "@/components/dashboard/footer";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full">
      <SidebarProvider>
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Header />
          <main className="mx-auto size-full flex-1 px-10 py-8">
            {children}
          </main>
          <Footer />
        </div>
      </SidebarProvider>
    </div>
  );
}