"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Gem, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"; // Assuming you have shadcn Sheet, if not, use standard Dialog or motion
import { sidebarLinks } from "./admin-sidebar"; // Import links from the main sidebar
import { cn } from "@/lib/utils";

export function MobileSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-stone-100 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 bg-stone-900 rounded-lg flex items-center justify-center text-amber-500">
          <Gem className="h-5 w-5" />
        </div>
        <span className="text-xl font-serif font-bold text-stone-900">
          Jewels.
        </span>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6 text-stone-600" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-72 p-0 bg-white border-r border-stone-100"
        >
          <SheetHeader className="h-24 flex items-center justify-center border-b border-stone-100 px-6">
            <SheetTitle className="flex items-center gap-2 w-full">
              <div className="h-8 w-8 bg-stone-900 rounded-lg flex items-center justify-center text-amber-500">
                <Gem className="h-5 w-5" />
              </div>
              <span className="text-2xl font-serif font-bold text-stone-900">
                Jewels.
              </span>
            </SheetTitle>
          </SheetHeader>

          <nav className="flex-1 px-4 py-8 space-y-1.5">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)} // Close menu on click
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                    isActive
                      ? "bg-amber-50 text-amber-900"
                      : "text-stone-500 hover:text-stone-900 hover:bg-stone-50",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      isActive ? "text-amber-600" : "text-stone-400",
                    )}
                  />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-stone-100 mt-auto absolute bottom-0 w-full">
            <button className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-red-600 hover:bg-red-50">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
