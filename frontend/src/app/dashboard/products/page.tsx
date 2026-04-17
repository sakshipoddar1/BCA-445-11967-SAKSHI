"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Loader2,
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Search,
  Filter,
  Package,
  Eye,
  ShoppingBag,
  Layers,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Product {
  id: number;
  name: string;
  slug: string;
  basePrice: number;
  imageUrls: string[];
  material: string;
  category: { name: string };
  collections: { name: string }[];
  isBestSeller: boolean;
  isNewArrival: boolean;
  variants: { id: number; stock: number }[];
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("products");
        setProducts(res.data.data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (
      !confirm(
        "Are you sure you want to delete this product? This action cannot be undone.",
      )
    )
      return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch {
      alert("Failed to delete product. Ensure no active orders depend on it.");
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toString().includes(searchQuery),
  );

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto p-4 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 tracking-tight uppercase">
            Master Catalog
          </h1>
          <p className="text-stone-500 mt-1 flex items-center gap-2">
            <ShoppingBag size={16} className="text-amber-600" />
            Manage {products.length} live products and collections.
          </p>
        </div>
        <Link href="/dashboard/products/new">
          <Button className="bg-stone-900 hover:bg-stone-800 text-white rounded-full shadow-lg hover:shadow-xl transition-all h-11 px-6">
            <Plus className="mr-2 h-4 w-4" /> Add New Piece
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-3xl shadow-sm border border-stone-100"
      >
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-4 top-3 h-4 w-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 pr-4 py-2.5 w-full text-sm bg-stone-50 border border-stone-200 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
          />
        </div>
        <Button
          variant="outline"
          className="w-full sm:w-auto rounded-full text-stone-600 border-stone-200 hover:bg-stone-50"
        >
          <Filter className="mr-2 h-4 w-4" /> Filter Catalog
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden"
      >
        <Table>
          <TableHeader className="bg-stone-50/50">
            <TableRow className="border-stone-100 hover:bg-transparent">
              <TableHead className="pl-8 py-5 w-[350px] text-stone-400 font-bold uppercase text-[10px] tracking-widest">
                Product
              </TableHead>
              <TableHead className="text-stone-400 font-bold uppercase text-[10px] tracking-widest">
                Classification
              </TableHead>
              <TableHead className="text-stone-400 font-bold uppercase text-[10px] tracking-widest">
                Base Price
              </TableHead>
              <TableHead className="text-stone-400 font-bold uppercase text-[10px] tracking-widest">
                Variants
              </TableHead>
              <TableHead className="text-right pr-8 text-stone-400 font-bold uppercase text-[10px] tracking-widest">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-64 text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-amber-500 mx-auto" />
                </TableCell>
              </TableRow>
            ) : filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="h-16 w-16 bg-stone-50 rounded-full flex items-center justify-center">
                      <ShoppingBag className="h-8 w-8 text-stone-300" />
                    </div>
                    <h3 className="text-lg font-serif font-medium text-stone-900">
                      No products found
                    </h3>
                    <p className="text-stone-500 text-sm">
                      Adjust your search or add a new product.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => (
                <TableRow
                  key={product.id}
                  className="group border-b border-stone-50 hover:bg-stone-50/50 transition-colors"
                >
                  <TableCell className="pl-8 py-4">
                    {/* Points to the Next.js frontend page, which fetches the API internally */}
                    <Link
                      href={`/dashboard/products/${product.id}`}
                      className="flex items-center gap-4 cursor-pointer group/link"
                    >
                      <div className="h-12 w-12 rounded-xl bg-stone-100 border border-stone-200 relative overflow-hidden flex-shrink-0 shadow-sm">
                        {product.imageUrls?.[0] ? (
                          <Image
                            src={product.imageUrls[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-stone-300">
                            <Package className="h-5 w-5" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-stone-900 group-hover/link:text-amber-600 transition-colors">
                          {product.name}
                        </span>
                        <span className="text-[10px] font-mono text-stone-400 uppercase tracking-tighter">
                          ID: #{product.id.toString().padStart(4, "0")}
                        </span>
                      </div>
                    </Link>
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-col gap-1.5 items-start">
                      <Badge
                        variant="outline"
                        className="rounded-full bg-white text-stone-600 border-stone-200 font-medium"
                      >
                        {product.category?.name || "Uncategorized"}
                      </Badge>
                      <div className="flex gap-1">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                          {product.material || "Gold"}
                        </span>
                        {product.isBestSeller && (
                          <span className="text-[9px] uppercase tracking-widest font-bold text-white bg-stone-900 px-1.5 py-0.5 rounded flex items-center gap-1">
                            <Sparkles size={8} /> Best
                          </span>
                        )}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="font-bold text-stone-900">
                    ₹{product.basePrice.toLocaleString()}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="secondary"
                      className="bg-stone-100 text-stone-600 hover:bg-stone-200"
                    >
                      <Layers className="h-3 w-3 mr-1" />
                      {product.variants?.length || 0} Options
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right pr-8">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-8 w-8 p-0 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-48 rounded-xl shadow-xl border-stone-100 p-2"
                      >
                        <DropdownMenuLabel className="text-xs uppercase tracking-widest text-stone-400">
                          Actions
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <Link href={`/dashboard/products/${product.id}`}>
                          <DropdownMenuItem className="cursor-pointer gap-2 rounded-lg font-medium text-stone-700">
                            <Pencil className="h-4 w-4 text-amber-600" /> Edit
                            Details
                          </DropdownMenuItem>
                        </Link>
                        <Link href={`/product/${product.slug}`} target="_blank">
                          <DropdownMenuItem className="cursor-pointer gap-2 rounded-lg font-medium text-stone-700">
                            <Eye className="h-4 w-4 text-stone-400" /> View Live
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDelete(product.id)}
                          className="gap-2 text-red-600 focus:text-red-700 focus:bg-red-50 cursor-pointer rounded-lg font-medium"
                        >
                          <Trash2 className="h-4 w-4" /> Delete Product
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </motion.div>
    </div>
  );
}
