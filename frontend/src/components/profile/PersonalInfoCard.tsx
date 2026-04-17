"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, Phone } from "lucide-react";
import { UserProfile } from "@/types/profile-types";

export default function PersonalInfoCard({
  profile,
}: {
  profile: UserProfile;
}) {
  return (
    <Card className="border-stone-100 shadow-sm rounded-2xl">
      <CardHeader className="border-b border-stone-100 pb-4">
        <CardTitle className="flex items-center gap-2 font-serif text-xl text-stone-900">
          <User className="h-5 w-5 text-amber-600" /> Personal Information
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
              Full Name
            </label>
            <div className="font-medium text-stone-900 text-lg">
              {profile.fullName}
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
              Email Address
            </label>
            <div className="flex items-center gap-2 font-medium text-stone-900 text-lg">
              <Mail className="h-4 w-4 text-stone-400" />
              {profile.email}
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
              Phone Number
            </label>
            <div className="flex items-center gap-2 font-medium text-stone-900 text-lg">
              <Phone className="h-4 w-4 text-stone-400" />
              {profile.phone || (
                <span className="text-stone-400 italic font-normal text-base">
                  Not provided
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
