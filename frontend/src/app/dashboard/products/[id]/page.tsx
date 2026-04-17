"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import api from "@/lib/axios";
import { AxiosError } from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Plus,
  Trash,
  Upload,
  Loader2,
  ArrowLeft,
  Layers,
  ImageIcon,
  Save,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Category {
  id: number;
  name: string;
}

interface Collection {
  id: number;
  name: string;
}

interface ProductVariant {
  id?: number;
  name: string;
  sku: string;
  price: string | number;
  weightGrams: string | number;
  [key: string]: any;
}

export default function EditProductPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    basePrice: "",
    categoryId: "",
    material: "Gold",
    gemstone: "None",
    isBestSeller: false,
    isNewArrival: true,
    collectionIds: [] as number[],
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [variants, setVariants] = useState<ProductVariant[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes, colRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get("/categories"),
          api.get("/collections"),
        ]);

        const prod = prodRes.data.data;

        setFormData({
          name: prod.name,
          description: prod.description || "",
          basePrice: prod.basePrice.toString(),
          categoryId: prod.categoryId.toString(),
          material: prod.material || "Gold",
          gemstone: prod.gemstone || "None",
          isBestSeller: prod.isBestSeller || false,
          isNewArrival: prod.isNewArrival || false,
          collectionIds: prod.collections?.map((c: any) => c.id) || [],
        });

        if (prod.imageUrls && prod.imageUrls.length > 0) {
          setPreviewUrl(prod.imageUrls[0]);
        }

        setVariants(prod.variants || []);
        setCategories(catRes.data.data);
        setCollections(colRes.data.data);
      } catch (err) {
        console.error("Failed to fetch product", err);
        router.push("/dashboard/products");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleVariantChange = (index: number, field: string, value: string) => {
    const newVariants = [...variants];
    newVariants[index][field] = value;
    setVariants(newVariants);
  };

  const addVariant = () => {
    setVariants([
      ...variants,
      { name: "", sku: "", price: "", weightGrams: "" },
    ]);
  };

  const removeVariant = (index: number) => {
    const newVariants = variants.filter((_, i) => i !== index);
    setVariants(newVariants);
  };

  const toggleCollection = (collectionId: number) => {
    setFormData((prev) => ({
      ...prev,
      collectionIds: prev.collectionIds.includes(collectionId)
        ? prev.collectionIds.filter((id) => id !== collectionId)
        : [...prev.collectionIds, collectionId],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);

    try {
      let currentImageUrl = previewUrl;

      if (imageFile) {
        const uploadFormData = new FormData();
        uploadFormData.append("image", imageFile);
        const uploadRes = await api.post("/upload", uploadFormData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        currentImageUrl = uploadRes.data.imageUrl;
      }

      const payload = {
        ...formData,
        basePrice: parseFloat(formData.basePrice),
        categoryId: parseInt(formData.categoryId),
        imageUrls: currentImageUrl ? [currentImageUrl] : [],
        variants: variants.map((v) => ({
          ...v,
          price: parseFloat(v.price.toString()),
          weightGrams: parseFloat(v.weightGrams.toString()),
        })),
      };

      await api.put(`/products/${id}`, payload);
      router.push("/dashboard/products");
    } catch (err) {
      const error = err as AxiosError<{ error: string }>;
      alert(error.response?.data?.error || "Update failed");
    } finally {
      setUpdating(false);
    }
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-10 w-10 text-amber-500" />
      </div>
    );

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20 px-4 font-sans">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => router.back()}
          className="rounded-xl border-stone-200"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 uppercase tracking-tight">
            Edit Masterpiece
          </h2>
          <p className="text-stone-500 text-sm">
            Refine details for {formData.name}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-3xl border-stone-100 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-stone-50/50 border-b border-stone-100">
              <CardTitle className="text-base font-bold uppercase tracking-widest flex items-center gap-2">
                <Layers size={18} /> Product Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label>Product Name</Label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-12 rounded-xl bg-stone-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    onValueChange={(val) =>
                      setFormData({ ...formData, categoryId: val })
                    }
                    value={formData.categoryId}
                  >
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => (
                        <SelectItem key={c.id} value={c.id.toString()}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Base Price (₹)</Label>
                  <Input
                    type="number"
                    name="basePrice"
                    value={formData.basePrice}
                    onChange={handleChange}
                    required
                    className="h-12 rounded-xl bg-stone-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="rounded-xl bg-stone-50 resize-none"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-stone-100 shadow-sm bg-white">
            <CardHeader className="bg-stone-50/50 border-b border-stone-100">
              <CardTitle className="text-base font-bold uppercase tracking-widest flex items-center gap-2">
                <Sparkles size={18} /> Marketing & Classification
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Material</Label>
                  <Select
                    onValueChange={(val) =>
                      setFormData({ ...formData, material: val })
                    }
                    value={formData.material}
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Gold", "Silver", "Platinum", "Rose Gold"].map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Gemstone</Label>
                  <Select
                    onValueChange={(val) =>
                      setFormData({ ...formData, gemstone: val })
                    }
                    value={formData.gemstone}
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "None",
                        "Diamond",
                        "Ruby",
                        "Emerald",
                        "Sapphire",
                        "Pearl",
                      ].map((g) => (
                        <SelectItem key={g} value={g}>
                          {g}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Add to Collections</Label>
                <div className="flex flex-wrap gap-2">
                  {collections.map((col) => (
                    <Button
                      key={col.id}
                      type="button"
                      variant={
                        formData.collectionIds.includes(col.id)
                          ? "default"
                          : "outline"
                      }
                      onClick={() => toggleCollection(col.id)}
                      className="rounded-full text-xs"
                    >
                      {col.name}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-8 pt-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isBestSeller"
                    checked={formData.isBestSeller}
                    onCheckedChange={(checked: boolean) =>
                      setFormData({ ...formData, isBestSeller: !!checked })
                    }
                  />
                  <Label htmlFor="isBestSeller">Best Seller piece</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isNewArrival"
                    checked={formData.isNewArrival}
                    onCheckedChange={(checked: boolean) =>
                      setFormData({ ...formData, isNewArrival: !!checked })
                    }
                  />
                  <Label htmlFor="isNewArrival">Mark as New Arrival</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* RESTORED: Product Variants Card */}
          <Card className="rounded-3xl border-stone-100 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-stone-50/50 border-b border-stone-100 pb-4 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold uppercase tracking-widest text-stone-800">
                Product Variants
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addVariant}
                className="bg-white border-stone-200 text-stone-600 hover:text-amber-700 hover:border-amber-200 text-xs h-8 rounded-full"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" /> Add Variant
              </Button>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <AnimatePresence>
                {variants.map((variant, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end border border-stone-100 p-4 rounded-2xl bg-stone-50/50 hover:bg-stone-50 transition-colors relative group"
                  >
                    <div className="sm:col-span-3 space-y-1.5">
                      <Label className="text-xs font-medium text-stone-500">
                        Name (Ex: Size 6)
                      </Label>
                      <Input
                        value={variant.name}
                        onChange={(e) =>
                          handleVariantChange(index, "name", e.target.value)
                        }
                        required
                        className="h-10 bg-white border-stone-200 rounded-xl"
                      />
                    </div>
                    <div className="sm:col-span-3 space-y-1.5">
                      <Label className="text-xs font-medium text-stone-500">
                        SKU
                      </Label>
                      <Input
                        value={variant.sku}
                        onChange={(e) =>
                          handleVariantChange(index, "sku", e.target.value)
                        }
                        required
                        className="h-10 bg-white border-stone-200 font-mono text-xs rounded-xl"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <Label className="text-xs font-medium text-stone-500">
                        Price (₹)
                      </Label>
                      <Input
                        type="number"
                        value={variant.price}
                        onChange={(e) =>
                          handleVariantChange(index, "price", e.target.value)
                        }
                        required
                        className="h-10 bg-white border-stone-200 rounded-xl"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <Label className="text-xs font-medium text-stone-500">
                        Weight (g)
                      </Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={variant.weightGrams}
                        onChange={(e) =>
                          handleVariantChange(
                            index,
                            "weightGrams",
                            e.target.value,
                          )
                        }
                        required
                        className="h-10 bg-white border-stone-200 rounded-xl"
                      />
                    </div>
                    <div className="sm:col-span-2 flex justify-end pb-0.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeVariant(index)}
                        disabled={variants.length === 1}
                        className="h-9 w-9 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-full"
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
          <Card className="rounded-3xl border-stone-100 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-stone-50/50 border-b border-stone-100">
              <CardTitle className="text-base font-bold uppercase tracking-widest">
                <ImageIcon size={18} /> Image
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="relative aspect-square rounded-2xl border-2 border-dashed border-stone-200 bg-stone-50 flex flex-col items-center justify-center overflow-hidden group transition-all">
                {previewUrl ? (
                  <Image
                    src={previewUrl}
                    alt="Product"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <Upload className="text-stone-400" />
                )}
                <input
                  title="Upload Image"
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleImageChange}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-stone-100 bg-white sticky top-6">
            <CardContent className="p-6 space-y-4">
              <Button
                type="submit"
                disabled={updating}
                className="w-full bg-stone-900 hover:bg-stone-800 h-12 rounded-2xl shadow-lg shadow-stone-200"
              >
                {updating ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" /> Save Changes
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.back()}
                className="w-full text-stone-500 rounded-2xl"
              >
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
