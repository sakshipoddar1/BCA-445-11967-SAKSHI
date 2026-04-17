"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Loader2,
  ArrowRight,
  User,
  Mail,
  Phone,
  Lock,
  Gem,
  ShieldCheck,
} from "lucide-react";
import { AxiosError } from "axios";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/users/register", formData);
      login(res.data.data, res.data.token);
      router.push("/");
    } catch (err) {
      if (err instanceof AxiosError && err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Registration failed. Please check your details.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2 bg-stone-50">
      {/* Left Side: Brand Visual */}
      <div className="hidden lg:flex relative flex-col bg-stone-900 text-white">
        <div className="absolute inset-0 bg-stone-900">
          {/* Abstract Luxury Background */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615655406736-b37c4fabf923?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-stone-900/40 to-stone-900" />
        </div>

        <div className="relative z-10 p-12 h-full flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
              <Gem className="h-6 w-6 text-amber-400" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-wide">
              Jewels.
            </span>
          </div>

          <div className="space-y-6 max-w-lg">
            <h2 className="text-4xl font-serif font-medium leading-tight">
              "Join our exclusive community of elegance."
            </h2>
            <div className="space-y-4 text-stone-300 text-sm">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                </div>
                <span>Verified Authenticity Guarantee</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <User className="h-4 w-4 text-amber-400" />
                </div>
                <span>Personalized Shopping Experience</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Registration Form */}
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
        {/* Mobile Header */}
        <div className="absolute top-6 left-6 lg:hidden flex items-center gap-2">
          <div className="h-8 w-8 bg-stone-900 rounded-lg flex items-center justify-center">
            <Gem className="h-5 w-5 text-amber-500" />
          </div>
          <span className="text-xl font-serif font-bold text-stone-900">
            Jewels.
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-sm space-y-8"
        >
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-3xl font-serif font-bold text-stone-900 tracking-tight">
              Create an account
            </h1>
            <p className="text-stone-500">
              Enter your details below to create your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-red-50 border border-red-100 text-red-600 text-sm p-3 rounded-lg flex items-center gap-2"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-red-600" />
                {error}
              </motion.div>
            )}

            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-stone-600">
                Full Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input
                  id="fullName"
                  placeholder="John Doe"
                  required
                  onChange={handleChange}
                  className="pl-10 bg-white border-stone-200 focus:border-amber-500 focus:ring-amber-500/20 h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-stone-600">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  onChange={handleChange}
                  className="pl-10 bg-white border-stone-200 focus:border-amber-500 focus:ring-amber-500/20 h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-stone-600">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input
                  id="phone"
                  placeholder="+91 98765 43210"
                  required
                  onChange={handleChange}
                  className="pl-10 bg-white border-stone-200 focus:border-amber-500 focus:ring-amber-500/20 h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-stone-600">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  onChange={handleChange}
                  className="pl-10 bg-white border-stone-200 focus:border-amber-500 focus:ring-amber-500/20 h-11"
                />
              </div>
              <p className="text-xs text-stone-400 mt-1">
                Must be at least 8 characters long
              </p>
            </div>

            <Button
              className="w-full bg-stone-900 hover:bg-stone-800 text-white h-11 rounded-lg shadow-lg hover:shadow-stone-900/20 transition-all font-medium text-base mt-2"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Creating
                  Account...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Sign Up <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-stone-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-amber-700 hover:text-amber-800 hover:underline transition-all"
            >
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
