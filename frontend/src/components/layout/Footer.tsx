"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FiInstagram,
  FiFacebook,
  FiMapPin,
  FiMail,
  FiChevronUp,
} from "react-icons/fi";
import {
  FaLinkedinIn,
  FaYoutube,
  FaGooglePay,
  FaCcMastercard,
  FaPaypal,
  FaCcVisa,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-white border-t border-stone-200 text-stone-600 font-sans">
      {/* Top Section: Link Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: Newsletter & Address */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg text-stone-900 font-medium">
                Subscribe to receive exciting offers!
              </h3>
              <form
                className="relative flex items-center"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-0 py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 focus:outline-none transition-colors text-sm placeholder:text-stone-400"
                  required
                />
                <button
                  title="submit button"
                  type="submit"
                  className="absolute right-2 text-stone-900"
                >
                  <FiMail className="w-5 h-5" />
                </button>
              </form>
            </div>

            <div className="space-y-2 pt-4">
              <h4 className="text-sm font-semibold text-stone-900 uppercase">
                JEWELS PVT LTD
              </h4>
              <p className="text-sm text-stone-500 leading-relaxed flex items-start gap-2">
                <FiMapPin className="w-4 h-4 mt-1 shrink-0" />
                <span>Registered Address : Patna, Bihar - India.</span>
              </p>
            </div>
          </div>

          {/* Column 2: Policy */}
          <div className="space-y-6 lg:pl-8">
            <h4 className="text-stone-900 text-base font-medium inline-block border-b border-stone-900 pb-1">
              Policy
            </h4>
            <ul className="space-y-3 text-sm text-stone-500">
              <li>
                <Link
                  href="/shipping-policy"
                  className="hover:text-stone-900 transition-colors"
                >
                  Shipping & Delivery Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="hover:text-stone-900 transition-colors"
                >
                  Return & Exchange Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/warranty"
                  className="hover:text-stone-900 transition-colors"
                >
                  Lifetime Warranty Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/buyback"
                  className="hover:text-stone-900 transition-colors"
                >
                  Lifetime BuyBack Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/payment-policy"
                  className="hover:text-stone-900 transition-colors"
                >
                  Payment Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/grievance"
                  className="hover:text-stone-900 transition-colors"
                >
                  Grievance Redressal Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Help */}
          <div className="space-y-6">
            <h4 className="text-stone-900 text-base font-medium inline-block border-b border-stone-900 pb-1">
              Help
            </h4>
            <ul className="space-y-3 text-sm text-stone-500">
              <li>
                <Link
                  href="/faq"
                  className="hover:text-stone-900 transition-colors"
                >
                  FAQ's
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-stone-900 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-stone-900 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-stone-900 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="hover:text-stone-900 transition-colors"
                >
                  Track Order
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="hover:text-stone-900 transition-colors"
                >
                  Return & Exchange
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: About Us */}
          <div className="space-y-6">
            <h4 className="text-stone-900 text-base font-medium inline-block border-b border-stone-900 pb-1">
              About Us
            </h4>
            <ul className="space-y-3 text-sm text-stone-500">
              <li>
                <Link
                  href="/about"
                  className="hover:text-stone-900 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="hover:text-stone-900 transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-stone-900 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/stores"
                  className="hover:text-stone-900 transition-colors"
                >
                  Stores & Services
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full border-t border-stone-200" />

      {/* Bottom Section: Socials, App, Payments */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
          {/* Left: Socials & App Download */}
          <div className="flex flex-col items-center lg:items-start space-y-6 w-full lg:w-1/3">
            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="h-10 w-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
              >
                <FiFacebook className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="h-10 w-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
              >
                <FiInstagram className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="h-10 w-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="h-10 w-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
              >
                <FaYoutube className="h-4 w-4" />
              </Link>
            </div>

            <div className="bg-orange-50/80 rounded-xl p-5 text-center w-full max-w-sm border border-orange-100">
              <h5 className="text-stone-900 font-medium mb-1 text-lg">
                Download the JEWELS App
              </h5>
              <p className="text-stone-500 text-sm">
                ( 5L+ Downloads | 4.4 <span className="text-amber-500">★</span>{" "}
                )
              </p>
            </div>
          </div>

          {/* Center: Copyright & Payments */}
          <div className="flex flex-col items-center space-y-4 w-full lg:w-1/3">
            <p className="text-stone-400 text-sm">
              All Rights Reserved &copy; {currentYear} Jewels.
            </p>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1.5 border border-stone-200 rounded flex items-center justify-center bg-white">
                <FaGooglePay className="h-5 w-auto text-stone-700" />
              </div>
              <div className="px-3 py-1.5 border border-stone-200 rounded flex items-center justify-center bg-white">
                <FaCcMastercard className="h-5 w-auto text-red-500" />
              </div>
              <div className="px-3 py-1.5 border border-stone-200 rounded flex items-center justify-center bg-white">
                <FaPaypal className="h-5 w-auto text-blue-600" />
              </div>
              <div className="px-3 py-1.5 border border-stone-200 rounded flex items-center justify-center bg-white">
                <FaCcVisa className="h-5 w-auto text-blue-800" />
              </div>
            </div>
            <p className="text-stone-900 text-lg font-medium pt-2">2025-26</p>
          </div>

          {/* Right: Scroll to Top */}
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
            <button
              onClick={scrollToTop}
              className="h-12 w-12 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors shadow-sm"
              aria-label="Scroll to top"
            >
              <FiChevronUp className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
