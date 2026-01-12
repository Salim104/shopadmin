"use client";

import React from 'react';
import { 
  Package,
  Search,
  Filter,
  Plus,
  MoreVertical,
  Layers,
  Archive,
  ArrowUpRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAdminStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import Link from 'next/link';

export default function ProductsPage() {
  const { products } = useAdminStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">Products Catalog</h1>
          <p className="text-zinc-500 font-medium">Manage your inventory, pricing, and product details.</p>
        </div>
        <Link href="/products/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
            <Plus className="w-4 h-4 mr-2" />
            Add New Product
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative col-span-2 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500" />
          <Input 
            placeholder="Search by product name, SKU, or category..." 
            className="h-11 pl-12 bg-[#0d121f] border-white/5 text-zinc-300 focus-visible:ring-blue-500/30"
          />
        </div>
        <Button variant="outline" className="h-11 border-white/5 bg-[#0d121f] text-zinc-400">
          Category: All
        </Button>
        <Button variant="outline" className="h-11 border-white/5 bg-[#0d121f] text-zinc-400">
          Sort by: Latest
        </Button>
      </div>

      <Card className="bg-[#0d121f] border-white/5 shadow-2xl shadow-black/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-8 tracking-wider">Product Info</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">SKU</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Category</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Price</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Stock Levels</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Status</TableHead>
              <TableHead className="w-[80px] py-6 px-8"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="border-white/5 hover:bg-white/[0.02] transition-all group">
                <TableCell className="py-5 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-lg overflow-hidden group-hover:border-blue-500/30 transition-all">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{product.name}</p>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-0.5">Updated {product.createdAt}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-6 font-mono text-xs text-zinc-400 tracking-tight">
                  {product.sku}
                </TableCell>
                <TableCell className="py-5 px-6">
                  <Badge variant="outline" className="bg-white/5 border-white/10 text-zinc-400 text-[10px] font-bold px-2 py-0.5">
                    {product.category}
                  </Badge>
                </TableCell>
                <TableCell className="py-5 px-6 font-extrabold text-white text-sm">
                  ${product.price.toFixed(2)}
                </TableCell>
                <TableCell className="py-5 px-6">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[10px] uppercase font-bold text-zinc-500 mb-1">
                      <span>Inventory</span>
                      <span className={cn(
                        product.stock <= 5 ? "text-rose-500" : "text-zinc-300"
                      )}>{product.stock} Units</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full transition-all duration-1000",
                          product.stock <= 5 ? "bg-rose-500" : "bg-blue-600"
                        )} 
                        style={{ width: `${Math.min((product.stock / 50) * 100, 100)}%` }} 
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-6">
                  <Badge className={cn(
                    "text-[10px] font-bold px-2.5 py-0.5 border-none",
                    product.status === 'In Stock' ? "bg-emerald-500/10 text-emerald-500" : 
                    product.status === 'Low Stock' ? "bg-amber-500/10 text-amber-500" : 
                    "bg-rose-500/10 text-rose-500"
                  )}>
                    {product.status.toUpperCase()}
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
