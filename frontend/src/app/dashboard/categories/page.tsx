"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Trash2,
  Loader2,
  Layers,
  Search,
  Tag,
  FolderOpen,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Category {
  id: number;
  name: string;
  slug: string;
  _count: { products: number };
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get("categories");
      setCategories(res.data.data);
    } catch (error) {
      console.error("Failed to fetch categories", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setSubmitting(true);
    try {
      await api.post("categories", { name: newCategoryName });
      setNewCategoryName("");
      setOpen(false);
      fetchCategories();
    } catch (error) {
      console.error("Failed to create category", error);
      alert("Failed to create category. Ensure the name is unique.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (
      !confirm("Are you sure? Only categories with 0 products can be deleted.")
    )
      return;
    try {
      await api.delete(`categories/${id}`);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (error: any) {
      alert(error.response?.data?.error || "Cannot delete category");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50/50 p-6 lg:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-serif font-bold text-stone-900 tracking-tight uppercase">
              Categories
            </h2>
            <p className="text-stone-500 mt-1 flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-amber-600" />
              Manage your product classifications
            </p>
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-stone-900 hover:bg-stone-800 text-white shadow-lg rounded-full px-6 transition-all">
                <Plus className="mr-2 h-4 w-4" /> Add Category
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl border-stone-100 shadow-2xl">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-stone-900">
                  Create Category
                </DialogTitle>
                <DialogDescription>
                  Add a new category for your shop.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-6 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Category Name</Label>
                  <div className="relative">
                    <Input
                      id="name"
                      placeholder="e.g. Diamond Necklaces"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="pl-10 h-12 rounded-xl"
                    />
                    <Tag className="absolute left-3 top-3.5 h-5 w-5 text-stone-400" />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-stone-900 h-12 rounded-xl"
                  >
                    {submitting ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      "Save Category"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-stone-50/30">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
              <input
                type="text"
                placeholder="Filter categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
            <div className="text-xs text-stone-400 font-bold uppercase tracking-widest">
              Total: {categories.length}
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[100px] pl-8">ID</TableHead>
                <TableHead>Name / Slug</TableHead>
                <TableHead>Linked Products</TableHead>
                <TableHead className="text-right pr-8">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-64 text-center">
                    <Loader2 className="h-8 w-8 animate-spin text-amber-500 mx-auto" />
                  </TableCell>
                </TableRow>
              ) : filteredCategories.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-64 text-center text-stone-400"
                  >
                    <Layers className="mx-auto mb-2 opacity-20" size={48} />
                    No categories found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredCategories.map((cat) => (
                  <TableRow
                    key={cat.id}
                    className="group hover:bg-stone-50/50 transition-colors"
                  >
                    <TableCell className="font-mono text-stone-400 text-xs pl-8">
                      #{cat.id.toString().padStart(3, "0")}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-stone-900">
                          {cat.name}
                        </span>
                        <span className="text-[10px] text-stone-400 font-mono">
                          /{cat.slug}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="bg-stone-100 text-stone-600 rounded-full px-3"
                      >
                        {cat._count?.products || 0} Products
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(cat.id)}
                        className="h-9 w-9 text-stone-300 hover:text-red-600 hover:bg-red-50 rounded-full transition-all md:opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
