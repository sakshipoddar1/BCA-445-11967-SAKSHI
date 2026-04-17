"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Search, ShoppingCart, Menu, User, LogOut, Gem, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "New Arrivals", slug: "new-arrivals", badge: null },
  { name: "Best Seller", slug: "best-seller", badge: null },
  { name: "Silver", slug: "silver", badge: null },
  { name: "Gold", slug: "gold", badge: "Luxe" },
  { name: "Diamonds", slug: "diamonds", badge: null },
  { name: "Platinum", slug: "platinum", badge: null },
  { name: "Rare Collections", slug: "rare-collections", badge: null },
  { name: "Gifting", slug: "gifting", badge: null },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false); // NEW: Mobile search state

  const { items } = useCartStore();
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsMobileSearchOpen(false); // Close mobile search after searching
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery(""); // Optional: clear search bar after redirect
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white ${
        isScrolled ? "shadow-md" : "border-b border-stone-100"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between gap-4 relative">
        {/* Mobile Menu */}
        <div className="lg:hidden">
          {isMounted && (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-stone-600">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0 overflow-y-auto">
                <SheetTitle className="sr-only">
                  Mobile Navigation Menu
                </SheetTitle>
                <div className="p-6 border-b border-stone-100 flex items-center gap-2">
                  <Gem className="h-6 w-6 text-amber-500" />
                  <span className="text-xl font-serif font-bold text-stone-900">
                    Jewels.
                  </span>
                </div>
                <nav className="flex flex-col p-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.slug}
                      href={`/collections/${link.slug}`}
                      className="py-3 px-4 text-stone-600 hover:bg-stone-50 hover:text-amber-700 rounded-lg transition-colors font-medium flex items-center justify-between"
                    >
                      {link.name}
                      {link.badge && (
                        <span
                          className={`text-[10px] px-6 py-0.5 rounded-none  text-white ${
                            link.badge === "Luxe"
                              ? "bg-amber-400"
                              : "bg-blue-500"
                          }`}
                        >
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          )}
        </div>

        <Link href="/" className="shrink-0 group">
          <span className="text-3xl font-serif font-bold text-stone-900 tracking-widest uppercase group-hover:text-amber-700 transition-colors">
            Jewels<span className="text-amber-500">.</span>
          </span>
        </Link>

        {/* Desktop Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
          <form onSubmit={handleSearch} className="w-full relative group">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for Mangalsutra, Rings..."
              className="w-full pl-6 pr-12 py-3 bg-stone-100 border-transparent rounded-full focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 focus:shadow-lg transition-all duration-300 text-sm placeholder:text-stone-400"
            />
            <button
              title="Search"
              type="submit"
              className="absolute right-2 top-1.5 p-1.5 rounded-full hover:bg-stone-200 text-stone-500 transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* Mobile Search Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-stone-600"
            onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
          >
            {isMobileSearchOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </Button>

          {/* Auth Section */}
          {!isMounted ? (
            <div className="h-10 w-10 rounded-full bg-stone-100 animate-pulse lg:block hidden" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-stone-600 hover:text-amber-700 hover:bg-amber-50 rounded-full"
                >
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 p-2 rounded-xl shadow-xl border-stone-100"
              >
                <DropdownMenuLabel className="text-stone-500 font-normal text-xs uppercase px-2">
                  Hi, {user.fullName?.split(" ")[0] || "User"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/profile">
                  <DropdownMenuItem className="cursor-pointer rounded-lg">
                    My Profile
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem
                  onClick={logout}
                  className="text-red-600 cursor-pointer rounded-lg"
                >
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button
                variant="ghost"
                size="icon"
                className="text-stone-600 hover:text-amber-700"
              >
                <User className="h-5 w-5" />
              </Button>
            </Link>
          )}

          {/* Cart Section */}
          <Link href="/cart">
            <Button
              variant="ghost"
              size="icon"
              className="text-stone-600 hover:text-amber-700 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              <AnimatePresence>
                {isMounted && items.length > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full"
                  >
                    {items.length}
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </Link>
        </div>
      </div>

      {/* NEW: Mobile Search Dropdown */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-stone-100 overflow-hidden shadow-md"
          >
            <div className="p-4">
              <form onSubmit={handleSearch} className="w-full relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-4 pr-10 py-3 bg-stone-100 border-transparent rounded-full focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 text-sm"
                  autoFocus
                />
                <button
                  title="submit"
                  type="submit"
                  className="absolute right-2 top-1.5 p-1.5 rounded-full text-stone-500"
                >
                  <Search className="h-5 w-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Nav */}
      <div className="hidden lg:block border-t border-stone-100">
        <div className="container mx-auto px-4 flex justify-center">
          <nav className="flex items-center gap-8 overflow-x-auto py-3 scrollbar-hide">
            {navLinks.map((link) => (
              <Link
                key={link.slug}
                href={`/collections/${link.slug}`}
                className="relative group py-1"
              >
                <span className="text-sm font-medium text-stone-600 group-hover:text-stone-900 transition-colors whitespace-nowrap">
                  {link.name}
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
                {link.badge && (
                  <span
                    className={`absolute -top-3 right-0 transform translate-x-1/2 text-[9px] font-bold text-white px-1.5 py-0.5 rounded-full shadow-sm z-10 ${
                      link.badge === "Luxe" ? "bg-amber-400" : "bg-blue-500"
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
