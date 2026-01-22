"use client";

import React from 'react';
import { 
  Layers,
  Plus,
  MoreVertical,
  ArrowUpRight,
  Package
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { cn } from "@/lib/utils";
import Link from 'next/link';
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function CategoriesPage() {
  const categories = useQuery(api.categories.list);

  if (!categories) {
    return <div className="text-white">Loading categories...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">Categories</h1>
          <p className="text-zinc-500 font-medium">Organize your products into collections.</p>
        </div>
        <Link href="/admin/categories/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
            <Plus className="w-4 h-4 mr-2" />
            Create New Category
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Card key={category._id} className="bg-[#0d121f] border-white/5 overflow-hidden group hover:border-blue-500/30 transition-all duration-300">
            <div className="aspect-[16/9] relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                 src={category.image} 
                 alt={category.name} 
                 className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-500" 
               />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d121f] to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{category.name}</h3>
                  <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                    <Package className="w-3.5 h-3.5" /> {category.count} Products
                  </p>
                </div>
                <Button variant="ghost" size="icon" className="h-10 w-10 bg-white/5 text-zinc-400 hover:text-white rounded-lg">
                  <ArrowUpRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <CardContent className="p-6 bg-[#0d121f] border-t border-white/5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Added on {category._creationTime ? new Date(category._creationTime).toLocaleDateString() : 'N/A'}</p>
                <div className="flex items-center gap-2">
                  <Link href={`/admin/categories/${category._id}`}>
                    <Button variant="ghost" size="sm" className="text-xs text-zinc-400 font-bold uppercase hover:text-white">Edit</Button>
                  </Link>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-600 hover:text-white"><MoreVertical className="w-4 h-4" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {/* Add New Placeholder */}
        <Link href="/admin/categories/new" className="block">
          <button className="w-full aspect-[16/9] md:aspect-auto h-full border-2 border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center gap-4 hover:border-blue-500/30 hover:bg-blue-600/5 transition-all text-zinc-600 hover:text-blue-400 group">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-all">
              <Plus className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest">New Category</span>
          </button>
        </Link>
      </div>
    </div>
  );
}
