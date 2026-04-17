"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Save,
  AlertCircle,
  Package,
  Search,
  RefreshCw,
  Tag,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface InventoryItem {
  id: number; // variantId
  sku: string;
  name: string; // variant name
  productName: string;
  image: string;
  material: string;
  stock: number;
  lowStockThreshold: number;
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [updates, setUpdates] = useState<{ [key: number]: number }>({});
  const [saving, setSaving] = useState<{ [key: number]: boolean }>({});

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const res = await api.get("products");
      const flatList: InventoryItem[] = [];

      res.data.data.forEach((p: any) => {
        p.variants.forEach((v: any) => {
          flatList.push({
            id: v.id,
            sku: v.sku,
            name: v.name,
            productName: p.name,
            image: p.imageUrls?.[0] || "",
            material: p.material || "N/A",
            stock: v.stock || 0,
            lowStockThreshold: 5,
          });
        });
      });
      setItems(flatList);
    } catch (err) {
      console.error("Failed to fetch inventory", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleStockChange = (id: number, val: string) => {
    const num = parseInt(val);
    if (!isNaN(num)) {
      setUpdates({ ...updates, [id]: num });
    } else if (val === "") {
      const newUpdates = { ...updates };
      delete newUpdates[id];
      setUpdates(newUpdates);
    }
  };

  const saveStock = async (id: number) => {
    const newStock = updates[id];
    if (newStock === undefined) return;

    setSaving({ ...saving, [id]: true });
    try {
      await api.put(`/inventory/${id}`, { stock: newStock });

      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, stock: newStock } : item,
        ),
      );
      const newUpdates = { ...updates };
      delete newUpdates[id];
      setUpdates(newUpdates);
    } catch (err) {
      alert("Failed to update stock. Ensure you have proper permissions.");
    } finally {
      setSaving({ ...saving, [id]: false });
    }
  };

  const filteredItems = items.filter(
    (item) =>
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-stone-50/30 p-6 lg:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-stone-900 tracking-tight">
              Inventory Control
            </h1>
            <p className="text-stone-500 mt-1 flex items-center gap-2">
              <Package className="h-4 w-4 text-amber-600" />
              Real-time stock management across variants
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative max-w-xs">
              <Search className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
              <Input
                placeholder="Search SKU or Product..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 bg-white border-stone-200 rounded-xl focus-visible:ring-amber-500/20"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={fetchInventory}
              className="h-11 w-11 rounded-xl border-stone-200 hover:bg-stone-100"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
            </Button>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-stone-50/50">
              <TableRow className="border-stone-100 hover:bg-transparent">
                <TableHead className="pl-8 py-5 text-[10px] uppercase font-bold tracking-widest text-stone-400">
                  Item Details
                </TableHead>
                <TableHead className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                  Material
                </TableHead>
                <TableHead className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                  Status
                </TableHead>
                <TableHead className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                  Stock Count
                </TableHead>
                <TableHead className="text-right pr-8 text-[10px] uppercase font-bold tracking-widest text-stone-400">
                  Action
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
              ) : filteredItems.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-64 text-center text-stone-400"
                  >
                    No items found matching your search.
                  </TableCell>
                </TableRow>
              ) : (
                filteredItems.map((item) => (
                  <TableRow
                    key={item.id}
                    className="group border-stone-50 hover:bg-stone-50/50 transition-colors"
                  >
                    <TableCell className="pl-8 py-4">
                      <div className="flex items-center gap-4">
                        <div className="relative h-12 w-12 rounded-xl border border-stone-100 bg-stone-50 overflow-hidden flex-shrink-0 shadow-sm">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.productName}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="h-full flex items-center justify-center text-stone-300">
                              <Package size={20} />
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-stone-900">
                            {item.productName}
                          </span>
                          <span className="text-[10px] font-mono text-stone-400 uppercase tracking-tighter">
                            {item.sku} • {item.name}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="outline"
                        className="rounded-full border-stone-200 text-stone-600 bg-white font-medium"
                      >
                        {item.material}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      {item.stock <= item.lowStockThreshold ? (
                        <div className="flex items-center gap-1.5 text-red-600 font-bold text-[11px] uppercase tracking-wider">
                          <AlertCircle size={14} /> Low Stock
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-green-600 font-bold text-[11px] uppercase tracking-wider">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />{" "}
                          Healthy
                        </div>
                      )}
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative w-20">
                          <Input
                            type="number"
                            className="h-10 bg-stone-50 border-stone-200 text-center font-mono rounded-lg focus:bg-white transition-all"
                            placeholder={item.stock.toString()}
                            onChange={(e) =>
                              handleStockChange(item.id, e.target.value)
                            }
                          />
                          {updates[item.id] !== undefined && (
                            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-white shadow-sm" />
                          )}
                        </div>
                        <span className="text-xs text-stone-400 font-medium">
                          Current: {item.stock}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="text-right pr-8">
                      <AnimatePresence>
                        {(updates[item.id] !== undefined ||
                          saving[item.id]) && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                          >
                            <Button
                              size="sm"
                              onClick={() => saveStock(item.id)}
                              disabled={saving[item.id]}
                              className="h-10 px-4 rounded-full bg-stone-900 hover:bg-stone-800 text-white shadow-lg shadow-stone-200 transition-all"
                            >
                              {saving[item.id] ? (
                                <Loader2 className="animate-spin h-4 w-4" />
                              ) : (
                                <span className="flex items-center gap-2 text-xs font-bold uppercase">
                                  <Save className="h-3 w-3" /> Update
                                </span>
                              )}
                            </Button>
                          </motion.div>
                        )}
                      </AnimatePresence>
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
