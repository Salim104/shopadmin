"use client";

import React from 'react';
import { 
  Image as ImageIcon,
  Plus,
  MoreVertical,
  ArrowUpRight,
  Eye,
  Trash2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/shared/ui/badge";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from 'next/link';

export default function BannersPage() {
  const banners = useQuery(api.banners.list);
  const deleteBanner = useMutation(api.banners.remove);

  if (!banners) {
    return <div className="text-foreground p-6">Loading banners...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Website Banners</h1>
          <p className="text-muted-foreground font-medium">Manage your storefront hero sections and promotions.</p>
        </div>
        <Link href="/admin/banners/new">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 font-bold">
            <Plus className="w-5 h-5 mr-1.5" />
            Add New Banner
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {banners.map((banner) => (
          <Card key={banner._id} className="bg-card border-border overflow-hidden group hover:border-primary/30 transition-all duration-300">
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-3 aspect-[21/9] md:aspect-auto relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                   src={banner.image} 
                   alt={banner.title} 
                   className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-500" 
                 />
                <div className="absolute inset-0 bg-gradient-to-r from-card/80 to-transparent" />
                <div className="absolute inset-x-8 bottom-8">
                  <Badge className={cn(
                    "mb-4 text-[10px] font-black px-3 py-1 border-none",
                    banner.status === 'active' ? "bg-emerald-500 text-white" : "bg-muted text-muted-foreground"
                  )}>
                    {banner.status.toUpperCase()}
                  </Badge>
                  <h3 className="text-3xl font-black text-foreground uppercase tracking-tighter max-w-md group-hover:text-primary transition-colors">
                    {banner.title}
                  </h3>
                </div>
              </div>

              <div className="md:col-span-2 p-8 flex flex-col justify-between bg-card">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Banner Info</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><MoreVertical className="w-4 h-4" /></Button>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Created At</span>
                      <span className="text-foreground font-bold">{new Date(banner._creationTime).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Click Through Rate</span>
                      <span className="text-emerald-500 font-black">4.2%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Visibility</span>
                      <span className="flex items-center gap-1.5 text-foreground font-bold">
                        <Eye className="w-3.5 h-3.5" /> Worldwide
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-6 mt-6 border-t border-border">
                  <Link href={`/admin/banners/${banner._id}`} className="flex-1">
                    <Button variant="outline" className="w-full border-border bg-muted/50 text-muted-foreground hover:text-foreground font-bold text-[10px] uppercase tracking-widest h-10">
                      Edit Banner
                    </Button>
                  </Link>
                  <Button 
                    className="flex-1 bg-muted/50 hover:bg-destructive/90 transition-colors text-muted-foreground hover:text-destructive-foreground font-bold text-[10px] uppercase tracking-widest h-10"
                    onClick={() => deleteBanner({ id: banner._id })}
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Delete
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
        
        {/* Upload Placeholder */}
        <Link href="/admin/banners/new" className="block">
          <div className="border-2 border-dashed border-border rounded-2xl h-64 flex flex-col items-center justify-center gap-4 hover:border-primary/30 hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary group cursor-pointer">
            <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center group-hover:bg-primary/20 transition-all border border-border">
              <ImageIcon className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-widest">Click to upload new banner</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1">Recommended size: 1920x600 px</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
