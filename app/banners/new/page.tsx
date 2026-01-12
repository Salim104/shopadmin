"use client";

import React from 'react';
import { 
  Image as ImageIcon,
  ArrowLeft,
  Save,
  Upload,
  Link as LinkIcon,
  Monitor
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';

export default function NewBannerPage() {
  const router = useRouter();

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 duration-700 max-w-5xl mx-auto pb-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-12 w-12 bg-[#0d121f] border border-white/5 text-zinc-400 hover:text-white rounded-xl"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Add New Banner</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Configure your storefront hero section.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-white/5 bg-[#0d121f] text-zinc-400 font-black uppercase tracking-widest text-[10px] px-8 hover:bg-rose-500/10 hover:text-rose-500 transition-all">
            Discard
          </Button>
          <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-blue-500/20">
            <Save className="w-4 h-4 mr-2" /> Save Banner
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-blue-500" /> Banner Content
            </h3>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Banner Title</label>
                <Input placeholder="e.g. Summer Collection 2026" className="h-14 bg-white/5 border-white/5 text-base font-bold text-white focus-visible:ring-blue-500/30" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Target URL (Link)</label>
                <div className="relative group">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
                  <Input placeholder="/collections/summer" className="h-14 pl-12 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Monitor className="w-4 h-4 text-emerald-500" /> Visibility
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Active Status</span>
                <div className="w-10 h-5 bg-blue-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <Upload className="w-4 h-4 text-purple-500" /> Banner Image
            </h3>
            <div className="aspect-[21/9] border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center gap-6 bg-white/5 hover:border-blue-500/30 hover:bg-blue-600/5 transition-all text-zinc-600 hover:text-blue-400 group cursor-pointer relative overflow-hidden">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-blue-600/20 transition-all">
                <Upload className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-center px-4">
                <p className="text-xs font-black uppercase tracking-widest">Upload Banner</p>
                <p className="text-[10px] font-bold text-zinc-500 uppercase mt-2">Recommended: 1920x600 px</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
