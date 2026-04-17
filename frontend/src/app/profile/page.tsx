"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Components
import { UserProfile } from "@/types/profile-types";
import ProfileHeader from "@/components/profile/ProfileHeader";
import PersonalInfoCard from "@/components/profile/PersonalInfoCard";
import SavedAddressesCard from "@/components/profile/SavedAddressCard";
import AccountStatusCard from "@/components/profile/AccountStatusCard";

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

export default function ProfilePage() {
  const router = useRouter();
  const { logout, isAuthenticated } = useAuthStore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }
    fetchProfile();
  }, [isAuthenticated, router]);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/users/profile");
      setProfile(res.data.data);
    } catch (error) {
      console.error("Failed to fetch profile", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
        <p className="text-stone-500 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* Hero Header Background */}
      <div className="h-48 lg:h-64 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/40 via-stone-900 to-stone-900" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      </div>

      <div className="container mx-auto px-4 max-w-5xl -mt-20 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Main Header */}
          <motion.div variants={itemVariants}>
            <ProfileHeader profile={profile} onLogout={logout} />
          </motion.div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 space-y-8"
            >
              <PersonalInfoCard profile={profile} />
              <SavedAddressesCard addresses={profile.addresses} />
            </motion.div>

            {/* Right Column */}
            <motion.div variants={itemVariants} className="space-y-6">
              <AccountStatusCard profile={profile} />

              {/* Help Support Card (Left inline since it's small/static) */}
              <Card className="border-stone-100 shadow-sm rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="font-serif font-bold text-stone-900 mb-2">
                    Need Help?
                  </h3>
                  <p className="text-sm text-stone-500 mb-4">
                    Our support team is available 24/7 to assist you with any
                    questions.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full border-stone-200 hover:bg-stone-50 hover:text-stone-900"
                  >
                    Contact Support
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
