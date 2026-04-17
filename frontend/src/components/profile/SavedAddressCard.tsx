"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Edit2 } from "lucide-react";
import { Address } from "@/types/profile-types";

export default function SavedAddressesCard({
  addresses,
}: {
  addresses?: Address[];
}) {
  return (
    <Card className="border-stone-100 shadow-sm rounded-2xl">
      <CardHeader className="border-b border-stone-100 pb-4 flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 font-serif text-xl text-stone-900">
            <MapPin className="h-5 w-5 text-amber-600" /> Saved Addresses
          </CardTitle>
          <CardDescription className="text-stone-500">
            Manage your delivery locations for faster checkout.
          </CardDescription>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-amber-700 hover:text-amber-800 hover:bg-amber-50"
        >
          + Add New
        </Button>
      </CardHeader>
      <CardContent className="p-6 md:p-8">
        {addresses && addresses.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {addresses.map((addr, idx) => (
              <div
                key={idx}
                className="p-5 border border-stone-200 rounded-xl bg-stone-50/50 hover:bg-white hover:shadow-md transition-all group relative"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-stone-400 hover:text-stone-900"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm">
                    <MapPin className="h-4 w-4 text-stone-500" />
                  </div>
                  <span className="font-semibold text-stone-900">Home</span>
                  {idx === 0 && (
                    <Badge
                      variant="outline"
                      className="text-[10px] bg-stone-200 border-stone-300 text-stone-600 ml-auto mr-8"
                    >
                      Default
                    </Badge>
                  )}
                </div>
                <div className="text-sm text-stone-600 leading-relaxed pl-10">
                  <p>{addr.line1}</p>
                  <p>
                    {addr.city}, {addr.state}
                  </p>
                  <p className="font-medium text-stone-900 mt-1">{addr.zip}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-stone-50/50 rounded-xl border border-dashed border-stone-200">
            <div className="h-12 w-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <MapPin className="h-6 w-6 text-stone-300" />
            </div>
            <p className="text-stone-500 font-medium">
              No addresses saved yet.
            </p>
            <p className="text-stone-400 text-sm mt-1">
              Addresses used at checkout will appear here.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
