"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
  name: string;
  sku: string;
  price: string;
  weightGrams: string;
  [key: string]: string;
}

export default function NewProductPage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Form State aligned with backend Choice 1 schema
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

  // Image State
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Variants State
  const [variants, setVariants] = useState<ProductVariant[]>([
    { name: "", sku: "", price: "", weightGrams: "" },
  ]);

  // Fetch Categories & Collections on Load
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, colRes] = await Promise.all([
          api.get("/categories"),
          api.get("/collections"),
        ]);
        setCategories(catRes.data.data);
        setCollections(colRes.data.data);
      } catch (err) {
        console.error("Failed to fetch initial data", err);
      } finally {
        setFetching(false);
      }
    };
    fetchData();
  }, []);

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

  // Submit Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = "";

      // 1. Upload Image (if selected)
      if (imageFile) {
        const uploadFormData = new FormData();
        uploadFormData.append("image", imageFile);

        const uploadRes = await api.post("/upload", uploadFormData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageUrl = uploadRes.data.imageUrl;
      }

      // 2. Prepare Product Payload
      const payload = {
        ...formData,
        basePrice: parseFloat(formData.basePrice),
        categoryId: parseInt(formData.categoryId),
        imageUrls: imageUrl ? [imageUrl] : [],
        variants: variants.map((v) => ({
          ...v,
          price: parseFloat(v.price),
          weightGrams: parseFloat(v.weightGrams),
        })),
      };

      // 3. Create Product (POST)
      await api.post("/products", payload);

      router.push("/dashboard/products");
    } catch (err) {
      const error = err as AxiosError<{ error: string }>;
      alert(error.response?.data?.error || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-10 w-10 text-amber-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20 px-4 font-sans">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => router.back()}
            className="h-10 w-10 border-stone-200 bg-white text-stone-500 hover:text-stone-900 hover:bg-stone-50 rounded-xl"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-serif font-bold text-stone-900 tracking-tight uppercase">
              Add New Piece
            </h2>
            <p className="text-stone-500 text-sm">
              Create a new master product in your catalog
            </p>
          </div>
        </div>
      </motion.div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Left Column: Basic Info, Marketing, Variants */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-8"
        >
          {/* Basic Details Card */}
          <Card className="rounded-3xl border-stone-100 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-stone-50/50 border-b border-stone-100 pb-4">
              <CardTitle className="text-base font-bold uppercase tracking-widest flex items-center gap-2">
                <Layers className="h-4 w-4 text-amber-500" /> Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-stone-600">
                  Product Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ex: Diamond Eternity Ring"
                  onChange={handleChange}
                  required
                  className="h-12 rounded-xl bg-stone-50 border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-amber-500/20"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-stone-600">
                    Category
                  </Label>
                  <Select
                    onValueChange={(val) =>
                      setFormData({ ...formData, categoryId: val })
                    }
                  >
                    <SelectTrigger
                      id="category"
                      className="h-12 rounded-xl bg-stone-50 border-stone-200"
                    >
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {categories.length === 0 ? (
                        <SelectItem value="none" disabled>
                          No Categories Found
                        </SelectItem>
                      ) : (
                        categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id.toString()}>
                            {cat.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="basePrice" className="text-stone-600">
                    Base Price (₹)
                  </Label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-stone-400 font-medium">
                      ₹
                    </span>
                    <Input
                      id="basePrice"
                      type="number"
                      name="basePrice"
                      onChange={handleChange}
                      required
                      className="pl-8 h-12 rounded-xl bg-stone-50 border-stone-200 focus:bg-white focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-stone-600">
                  Description
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe the craftsmanship..."
                  onChange={handleChange}
                  rows={4}
                  className="rounded-xl bg-stone-50 border-stone-200 focus:bg-white focus:border-amber-500 resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Marketing Collections & Flags Card */}
          <Card className="rounded-3xl border-stone-100 shadow-sm bg-white">
            <CardHeader className="bg-stone-50/50 border-b border-stone-100 pb-4">
              <CardTitle className="text-base font-bold uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500" /> Marketing &
                Classification
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-stone-600">Material</Label>
                  <Select
                    onValueChange={(val) =>
                      setFormData({ ...formData, material: val })
                    }
                    value={formData.material}
                  >
                    <SelectTrigger className="h-12 rounded-xl bg-stone-50 border-stone-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {["Gold", "Silver", "Platinum", "Rose Gold"].map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-stone-600">Gemstone</Label>
                  <Select
                    onValueChange={(val) =>
                      setFormData({ ...formData, gemstone: val })
                    }
                    value={formData.gemstone}
                  >
                    <SelectTrigger className="h-12 rounded-xl bg-stone-50 border-stone-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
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
                <Label className="text-stone-600">
                  Add to Collections (Optional)
                </Label>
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
                      className="rounded-full text-xs font-medium"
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
                  <Label
                    htmlFor="isBestSeller"
                    className="cursor-pointer text-stone-700"
                  >
                    Best Seller piece
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isNewArrival"
                    checked={formData.isNewArrival}
                    onCheckedChange={(checked: boolean) =>
                      setFormData({ ...formData, isNewArrival: !!checked })
                    }
                  />
                  <Label
                    htmlFor="isNewArrival"
                    className="cursor-pointer text-stone-700"
                  >
                    Mark as New Arrival
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Variants Card */}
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
        </motion.div>

        {/* Right Column: Image Upload & Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8"
        >
          <Card className="rounded-3xl border-stone-100 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-stone-50/50 border-b border-stone-100 pb-4">
              <CardTitle className="text-base font-bold uppercase tracking-widest flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-amber-500" /> Primary Image
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="relative aspect-[4/5] rounded-2xl border-2 border-dashed border-stone-200 bg-stone-50 flex flex-col items-center justify-center overflow-hidden group hover:border-amber-300 hover:bg-amber-50/30 transition-all cursor-pointer">
                {previewUrl ? (
                  <>
                    <Image
                      src={previewUrl}
                      alt="Product preview"
                      fill
                      className="object-cover transition-opacity duration-300 group-hover:opacity-70"
                      unoptimized
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg text-sm font-medium text-stone-800 flex items-center gap-2">
                        <Upload className="h-4 w-4" /> Change Image
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center space-y-2 p-4">
                    <div className="h-12 w-12 bg-white shadow-sm rounded-full flex items-center justify-center mx-auto text-stone-400 group-hover:scale-110 transition-transform duration-300">
                      <Upload className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-stone-700">
                        Click to upload
                      </p>
                      <p className="text-xs text-stone-400">
                        JPG, PNG, WebP up to 5MB
                      </p>
                    </div>
                  </div>
                )}
                <input
                  title="Upload Image"
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  onChange={handleImageChange}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-stone-100 shadow-sm bg-white sticky top-6">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-serif font-bold text-stone-900 text-lg">
                Publish Product
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                Ready to launch? Ensure your SKU codes are unique and your base
                price matches your main variant.
              </p>
              <div className="pt-4 flex flex-col gap-3">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-stone-900 hover:bg-stone-800 text-white h-12 rounded-2xl shadow-lg hover:shadow-xl transition-all font-bold tracking-wide"
                >
                  {loading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <Save className="mr-2 h-5 w-5" /> Launch Product
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => router.back()}
                  className="w-full text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-2xl h-11"
                >
                  Discard
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </form>
    </div>
  );
}
