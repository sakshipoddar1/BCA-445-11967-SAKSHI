"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Edit2, ShieldCheck, Settings, LogOut, Package } from "lucide-react";
import { UserProfile } from "@/types/profile-types";

interface ProfileHeaderProps {
  profile: UserProfile;
  onLogout: () => void;
}

export default function ProfileHeader({
  profile,
  onLogout,
}: ProfileHeaderProps) {
  return (
    <Card className="border-none shadow-xl shadow-stone-200/50 bg-white rounded-3xl overflow-hidden">
      <div className="p-6 md:p-8 flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8">
        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-br from-amber-200 to-stone-200 rounded-full blur opacity-50 group-hover:opacity-75 transition duration-500"></div>
          <Avatar className="h-32 w-32 border-4 border-white shadow-lg relative">
            <AvatarImage
              src={`https://ui-avatars.com/api/?name=${profile.fullName}&background=f5f5f4&color=78350f&size=128`}
              alt={profile.fullName}
            />
            <AvatarFallback className="text-2xl bg-stone-100 text-stone-700">
              {profile.fullName.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <button
            title="Edit Profile"
            className="absolute bottom-2 right-2 bg-stone-900 text-white p-1.5 rounded-full shadow-md hover:bg-amber-600 transition-colors"
          >
            <Edit2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex-1 text-center md:text-left space-y-2 mb-2">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">
            {profile.fullName}
          </h1>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <Badge
              variant="secondary"
              className="bg-amber-50 text-amber-800 border-amber-100 px-3 py-1 text-xs uppercase tracking-wide"
            >
              {profile.role} Account
            </Badge>
            <span className="text-sm text-stone-500 flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-green-600" /> Verified Member
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Button
            asChild
            variant="outline"
            className="border-stone-200 hover:bg-stone-50 text-stone-700"
          >
            <Link href="/settings">
              <Settings className="mr-2 h-4 w-4" /> Settings
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="border-stone-200 hover:bg-stone-50 text-stone-700"
          >
            <Link href="/my-orders">
              <Package className="mr-2 h-4 w-4" /> Orders
            </Link>
          </Button>

          <Button
            variant="destructive"
            onClick={onLogout}
            className="bg-red-50 text-red-600 hover:bg-red-100 border-red-100 border shadow-none"
          >
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </div>
      </div>
    </Card>
  );
}
