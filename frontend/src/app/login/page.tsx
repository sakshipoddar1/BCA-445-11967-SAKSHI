"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { AxiosError } from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Gem, ArrowRight } from "lucide-react";
import { GoogleLogin, CredentialResponse } from "@react-oauth/google";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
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
      // 1. Log the attempt
      console.log("Attempting login with:", { email: formData.email });

      const res = await api.post("/users/login", formData);

      // 2. Log the raw success response
      console.log("Login success response:", res.data);

      const userData = res.data.data || res.data.user;
      const userToken = res.data.token;

      if (!userData || !userToken) {
        console.error("Missing data in response:", res.data);
        throw new Error(
          "Invalid response from server: Missing user data or token",
        );
      }

      login(userData, userToken);

      // Role-based redirect
      if (
        userData.role === "STAFF" ||
        userData.role === "SUPERADMIN" ||
        userData.role === "STORE_MANAGER"
      ) {
        router.push("/dashboard");
      } else {
        router.push("/");
      }
    } catch (err) {
      // 3. Log the full error object
      console.error("Login Request Failed:", err);

      if (err instanceof AxiosError) {
        // Log the specific backend response details
        console.error("Backend Error Response:", err.response?.data);
        console.error("Backend Status:", err.response?.status);

        if (err.response?.data?.message) {
          setError(err.response.data.message);
        } else {
          setError(`Login failed: ${err.message}`);
        }
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse,
  ) => {
    try {
      setLoading(true);
      console.log("Google Credential Received", credentialResponse); // Log Google Credential

      const res = await api.post("/users/google", {
        token: credentialResponse.credential,
      });

      console.log("Google Login Backend Response:", res.data); // Log Backend Response

      const userData = res.data.data || res.data.user;
      const userToken = res.data.token;

      login(userData, userToken);

      if (userData?.role === "STAFF" || userData?.role === "SUPERADMIN")
        router.push("/dashboard");
      else router.push("/");
    } catch (err) {
      console.error("Google Login Error", err);
      if (err instanceof AxiosError) {
        console.error("Google Backend Error:", err.response?.data);
      }
      setError("Google Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2 bg-stone-50">
      {/* Left Side: Brand Visual */}
      <div className="hidden lg:flex relative flex-col bg-stone-900 text-white">
        <div className="absolute inset-0 bg-stone-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2075&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-overlay" />
          <div className="absolute inset-0 bg-linear-to-t from-stone-900 via-stone-900/60 to-transparent" />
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
              "Jewellery is like the perfect spice - it always complements
              what’s already there."
            </h2>
            <div className="flex items-center gap-4 text-sm text-stone-300">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-stone-900 bg-stone-700"
                  />
                ))}
              </div>
              <p>Joined by 10,000+ elegance seekers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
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
              Welcome back
            </h1>
            <p className="text-stone-500">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-stone-600">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  onChange={handleChange}
                  className="bg-white border-stone-200 focus:border-amber-500 focus:ring-amber-500/20 h-11"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-stone-600">
                    Password
                  </Label>
                  <Link
                    href="#"
                    className="text-sm font-medium text-amber-700 hover:text-amber-800 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  onChange={handleChange}
                  className="bg-white border-stone-200 focus:border-amber-500 focus:ring-amber-500/20 h-11"
                />
              </div>
            </div>

            <Button
              className="w-full bg-stone-900 hover:bg-stone-800 text-white h-11 rounded-lg shadow-lg hover:shadow-stone-900/20 transition-all font-medium text-base"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing in...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Sign In <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-stone-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-stone-50 px-2 text-stone-400 font-medium">
                Or continue with
              </span>
            </div>
          </div>

          <div className="flex justify-center w-full">
            <div className="w-full max-w-300px">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Google Login Failed")}
                useOneTap
                theme="outline"
                shape="pill"
                width="300"
                logo_alignment="center"
              />
            </div>
          </div>

          <p className="text-center text-sm text-stone-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-amber-700 hover:text-amber-800 hover:underline transition-all"
            >
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
