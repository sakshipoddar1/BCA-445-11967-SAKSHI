"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  ArrowLeft,
  User,
  Lock,
  Bell,
  ShieldAlert,
  Save,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function SettingsPage() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      <div className="h-32 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops)) from-amber-900/40 via-stone-900 to-stone-900" />
      </div>

      <div className="container mx-auto px-4 max-w-5xl -mt-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4"
          >
            <Button
              onClick={() => router.push("/profile")}
              variant="outline"
              size="icon"
              className="bg-white border-stone-200 text-stone-700 hover:bg-stone-100 rounded-full h-10 w-10 shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-serif font-bold text-white drop-shadow-md">
              Settings
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-4">
            {/* Sidebar */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-1 space-y-2"
            >
              <NavButton
                active={activeTab === "profile"}
                onClick={() => setActiveTab("profile")}
                icon={<User className="h-4 w-4" />}
                label="General Profile"
              />
              <NavButton
                active={activeTab === "security"}
                onClick={() => setActiveTab("security")}
                icon={<Lock className="h-4 w-4" />}
                label="Security & Password"
              />
              <NavButton
                active={activeTab === "notifications"}
                onClick={() => setActiveTab("notifications")}
                icon={<Bell className="h-4 w-4" />}
                label="Notifications"
              />
            </motion.div>

            {/* Main Content */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-3 space-y-6"
            >
              {/* --- PROFILE TAB --- */}
              {activeTab === "profile" && (
                <Card className="border-stone-100 shadow-sm rounded-2xl">
                  <CardHeader className="border-b border-stone-100 pb-4">
                    <CardTitle className="font-serif text-xl text-stone-900">
                      Profile Information
                    </CardTitle>
                    <CardDescription className="text-stone-500">
                      Update your personal details and how others see you.
                    </CardDescription>
                  </CardHeader>
                  <form onSubmit={handleSave}>
                    <CardContent className="p-6 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label
                            htmlFor="fullName"
                            className="text-sm font-medium text-stone-700"
                          >
                            Full Name
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            defaultValue=""
                            className="flex h-10 w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="phone"
                            className="text-sm font-medium text-stone-700"
                          >
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            defaultValue=""
                            className="flex h-10 w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-stone-700"
                        >
                          Email Address (Read Only)
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          disabled
                          defaultValue=""
                          className="flex h-10 w-full rounded-md border border-stone-200 bg-stone-50 text-stone-500 px-3 py-2 text-sm cursor-not-allowed"
                        />
                      </div>
                    </CardContent>
                    <CardFooter className="bg-stone-50/50 border-t border-stone-100 p-4 rounded-b-2xl justify-end">
                      <Button
                        type="submit"
                        disabled={isSaving}
                        className="bg-amber-600 hover:bg-amber-700 text-white shadow-md"
                      >
                        {isSaving ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Save className="mr-2 h-4 w-4" />
                        )}
                        Save Changes
                      </Button>
                    </CardFooter>
                  </form>
                </Card>
              )}

              {/* --- SECURITY TAB --- */}
              {activeTab === "security" && (
                <Card className="border-stone-100 shadow-sm rounded-2xl">
                  <CardHeader className="border-b border-stone-100 pb-4">
                    <CardTitle className="font-serif text-xl text-stone-900">
                      Security Settings
                    </CardTitle>
                    <CardDescription className="text-stone-500">
                      Manage your password and secure your account.
                    </CardDescription>
                  </CardHeader>
                  <form onSubmit={handleSave}>
                    <CardContent className="p-6 space-y-5">
                      <div className="space-y-2">
                        <label
                          htmlFor="currentPassword"
                          className="text-sm font-medium text-stone-700"
                        >
                          Current Password
                        </label>
                        <input
                          id="currentPassword"
                          name="currentPassword"
                          type="password"
                          placeholder="••••••••"
                          className="flex h-10 w-full max-w-md rounded-md border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="newPassword"
                          className="text-sm font-medium text-stone-700"
                        >
                          New Password
                        </label>
                        <input
                          id="newPassword"
                          name="newPassword"
                          type="password"
                          placeholder="Enter new password"
                          className="flex h-10 w-full max-w-md rounded-md border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </CardContent>
                    <CardFooter className="bg-stone-50/50 border-t border-stone-100 p-4 rounded-b-2xl justify-end">
                      <Button
                        type="submit"
                        disabled={isSaving}
                        className="bg-stone-900 hover:bg-stone-800 text-white"
                      >
                        {isSaving ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Lock className="mr-2 h-4 w-4" />
                        )}
                        Update Password
                      </Button>
                    </CardFooter>
                  </form>

                  <div className="p-6 mt-4 border-t border-red-100 bg-red-50/50 rounded-b-2xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-red-800 font-semibold flex items-center gap-2">
                          <ShieldAlert className="h-4 w-4" /> Danger Zone
                        </h4>
                        <p className="text-sm text-red-600 mt-1">
                          Permanently delete your account and all associated
                          data.
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        className="bg-red-600 hover:bg-red-700"
                      >
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              {/* --- NOTIFICATIONS TAB --- */}
              {activeTab === "notifications" && (
                <Card className="border-stone-100 shadow-sm rounded-2xl">
                  <CardHeader className="border-b border-stone-100 pb-4">
                    <CardTitle className="font-serif text-xl text-stone-900">
                      Notification Preferences
                    </CardTitle>
                    <CardDescription className="text-stone-500">
                      Choose what updates you want to receive.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4
                          className="text-stone-900 font-medium"
                          id="order-updates-label"
                        >
                          Order Updates
                        </h4>
                        <p className="text-sm text-stone-500">
                          Receive emails about your order status.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        aria-labelledby="order-updates-label"
                        defaultChecked
                        className="h-5 w-5 accent-amber-600 rounded cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4
                          className="text-stone-900 font-medium"
                          id="promo-offers-label"
                        >
                          Promotional Offers
                        </h4>
                        <p className="text-sm text-stone-500">
                          Get notified about sales and new products.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        aria-labelledby="promo-offers-label"
                        className="h-5 w-5 accent-amber-600 rounded cursor-pointer"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function NavButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
        active
          ? "bg-white text-amber-700 shadow-sm border border-stone-200"
          : "text-stone-500 hover:bg-stone-200/50 hover:text-stone-900 border border-transparent"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
