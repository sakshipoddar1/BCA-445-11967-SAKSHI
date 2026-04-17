"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ShippingFormProps {
  formData: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  errorMessage: string;
}

export default function ShippingForm({
  formData,
  onChange,
  onSubmit,
  errorMessage,
}: ShippingFormProps) {
  return (
    <Card className="border-none shadow-xl shadow-stone-200/40 bg-white rounded-3xl overflow-hidden mb-8">
      <CardHeader className="bg-stone-50/50 border-b border-stone-100 pb-6 pt-8 px-8">
        <CardTitle className="font-serif text-xl">Shipping Details</CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
            {errorMessage}
          </div>
        )}

        <form id="checkout-form" onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                required
                value={formData.fullName}
                onChange={onChange}
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={onChange}
                className="h-11 rounded-xl"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              required
              value={formData.phone}
              onChange={onChange}
              className="h-11 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Street Address</Label>
            <Input
              id="address"
              required
              value={formData.address}
              onChange={onChange}
              className="h-11 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                required
                value={formData.city}
                onChange={onChange}
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                required
                value={formData.state}
                onChange={onChange}
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2 md:col-span-1 col-span-2">
              <Label htmlFor="zip">ZIP Code</Label>
              <Input
                id="zip"
                required
                value={formData.zip}
                onChange={onChange}
                className="h-11 rounded-xl"
              />
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
