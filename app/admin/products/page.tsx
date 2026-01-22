"use client";

import React from 'react';
import { 
  Package,
  Plus,
  Search,
  Filter,
  MoreVertical,
  ArrowUpRight,
  TrendingUp,
  Box,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/shared/ui/table";
import { Input } from "@/components/shared/ui/input";
import { Badge } from "@/components/shared/ui/badge";
import { cn } from "@/lib/utils";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from 'next/link';

export default function ProductsPage() {
  const products = useQuery(api.products.list);

  if (!products) {
    return <div className="text-white">Loading products...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">Products</h1>
          <p className="text-zinc-500 font-medium">Manage your inventory and product catalogs.</p>
        </div>
        <Link href="/admin/products/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
            <Plus className="w-4 h-4 mr-2" />
            Add New Product
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative col-span-2 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          <Input 
             placeholder="Search products..." 
             className="h-11 pl-12 bg-[#0d121f] border-white/5 text-zinc-300 focus-visible:ring-blue-500/30"
          />
        </div>
        <Button variant="outline" className="h-11 border-white/5 bg-[#0d121f] text-zinc-400">
          Category: All
        </Button>
        <Button variant="outline" className="h-11 border-white/5 bg-[#0d121f] text-zinc-400">
          Stock: All
        </Button>
      </div>

      <Card className="bg-[#0d121f] border-white/5 shadow-2xl shadow-black/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent px-6">
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-8 tracking-wider">Product</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Category</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Price</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Inventory</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Status</TableHead>
              <TableHead className="w-[80px] py-6 px-8"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product._id} className="border-white/5 hover:bg-white/[0.02] transition-all group">
                <TableCell className="py-5 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/5 overflow-hidden flex items-center justify-center p-1 group-hover:border-blue-500/30 transition-all">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{product.name}</p>                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-0.5">SKU-{product._id.slice(-6).toUpperCase()}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-6">
                  <Badge variant="outline" className="text-[10px] font-bold border-white/10 bg-white/5 text-zinc-400 uppercase tracking-widest px-2.5 py-0.5">{product.category}</Badge>
                </TableCell>
                <TableCell className="py-5 px-6 font-extrabold text-white text-sm">
                  ${product.price.toFixed(2)}
                </TableCell>
                <TableCell className="py-5 px-6">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 max-w-[100px] h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={cn(
                        "h-full rounded-full",
                        product.stock > 20 ? "bg-emerald-500" : product.stock > 0 ? "bg-amber-500" : "bg-rose-500"
                      )} style={{ width: `${Math.min(product.stock, 100)}%` }} />
                    </div>
                    <span className="text-xs font-bold text-zinc-400">{product.stock}</span>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-6">
                  <Badge className={cn(
                    "text-[10px] font-black px-2.5 py-0.5 border-none",
                    product.stock > 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                  )}>
                    {product.stock > 0 ? 'ACTIVE' : 'OUT OF STOCK'}
                  </Badge>
                </TableCell>
                <TableCell className="py-5 px-8 text-right">
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-zinc-600 hover:text-white">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
