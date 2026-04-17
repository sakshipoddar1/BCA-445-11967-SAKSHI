import { AdminSidebar } from "@/components/admin-sidebar";
import { MobileSidebar } from "@/components/mobile-sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      {/* 1. Mobile Sidebar */}
      <MobileSidebar />

      {/* 2. Desktop Sidebar */}
      <AdminSidebar />

      {/* 3. Main Content Wrapper */}
      <main className="ml-0 md:ml-72 min-h-screen transition-all duration-300 ease-in-out">
        <div className="p-4 pt-24 md:p-8 lg:p-12 lg:pt-40 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
