"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  List,
  Package,
  LogOut,
  ClipboardList,
  User,
  Gem,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// Export links so we can reuse them in the Mobile Sidebar
export const sidebarLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/products", label: "Products", icon: ShoppingBag },
  { href: "/dashboard/categories", label: "Categories", icon: List },
  { href: "/dashboard/orders", label: "Orders", icon: Package },
  { href: "/dashboard/inventory", label: "Inventory", icon: ClipboardList },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-72 bg-white/80 backdrop-blur-xl border-r border-stone-200 min-h-screen flex-col fixed left-0 top-0 z-40 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)]">
      {/* Brand Header */}
      <div className="h-24 flex items-center px-8 border-b border-stone-100">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 bg-stone-900 rounded-lg flex items-center justify-center text-amber-500 group-hover:rotate-12 transition-transform duration-300">
            <Gem className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-serif font-bold tracking-tight text-stone-900">
            Jewels<span className="text-amber-500">.</span>
          </h2>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 mt-6 space-y-1.5 overflow-y-auto">
        <div className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-yellow-800">
          Menu
        </div>
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className="block relative group"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-amber-50 rounded-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
              <div
                className={cn(
                  "relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300",
                  isActive
                    ? "text-amber-900"
                    : "text-stone-500 hover:text-stone-900 hover:bg-stone-50",
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    isActive
                      ? "text-amber-600"
                      : "text-stone-400 group-hover:text-stone-600",
                  )}
                />
                {link.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-stone-100 bg-stone-50/50">
        <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-white border border-stone-100 shadow-sm">
          <div className="h-9 w-9 bg-stone-100 rounded-full flex items-center justify-center border border-stone-200">
            <User className="h-4 w-4 text-stone-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-stone-900 truncate">Admin</p>
            <p className="text-xs text-stone-400 truncate">admin@jewels.com</p>
          </div>
        </div>
        <button className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-all">
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
