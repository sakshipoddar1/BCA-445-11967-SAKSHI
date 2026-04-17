"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";
import { UserProfile } from "@/types/profile-types";

export default function AccountStatusCard({
  profile,
}: {
  profile: UserProfile;
}) {
  return (
    <Card className="bg-stone-900 text-white border-none shadow-xl rounded-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <ShieldCheck className="h-32 w-32" />
      </div>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-amber-400">
          <ShieldCheck className="h-5 w-5" /> Account Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 relative z-10">
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <span className="text-stone-400 text-sm">Verification</span>
          <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/30 border-none">
            Verified
          </Badge>
        </div>
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <span className="text-stone-400 text-sm">Member Since</span>
          <span className="font-medium">Jan 2024</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-stone-400 text-sm">Role</span>
          <span className="font-medium capitalize">
            {profile.role.toLowerCase()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
