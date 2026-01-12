"use client";

import React from 'react';
import { 
  Ticket,
  ArrowLeft,
  Save,
  Tag,
  Calendar,
  Zap,
  Percent,
  Hash
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';

export default function NewCouponPage() {
  const router = useRouter();

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 duration-700 max-w-4xl mx-auto pb-10">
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
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Create Coupon</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Set up a new discount promotion for your customers.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-white/5 bg-[#0d121f] text-zinc-400 font-black uppercase tracking-widest text-[10px] px-8 hover:bg-rose-500/10 hover:text-rose-500 transition-all">
            Discard
          </Button>
          <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-blue-500/20">
            <Save className="w-4 h-4 mr-2" /> Save Coupon
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="bg-[#0d121f] border-white/5 p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-600/5 blur-3xl -ml-16 -mt-16" />
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-10 flex items-center gap-3">
            <Hash className="w-5 h-5 text-blue-500" /> Coupon Configuration
          </h3>
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Coupon Code</label>
              <div className="relative group">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
                <Input placeholder="e.g. SUMMER25" className="h-14 pl-12 bg-white/5 border-white/5 text-lg font-black text-white focus-visible:ring-blue-500/30 uppercase tracking-widest" />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Discount Value</label>
              <div className="relative group">
                <Percent className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-emerald-500 transition-colors" />
                <Input type="number" placeholder="25" className="h-14 pl-12 bg-white/5 border-white/5 text-lg font-black text-white focus-visible:ring-blue-500/30" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Expiry Date</label>
              <div className="relative group">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-amber-500 transition-colors" />
                <Input type="date" className="h-14 pl-12 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30" />
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-10 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-500" /> Restrictions
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Minimum Order Value ($)</label>
                <Input type="number" placeholder="0.00" className="h-14 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Usage Limit per User</label>
                <Input type="number" placeholder="1" className="h-14 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30" />
              </div>
            </div>
          </Card>

          <div className="p-8 bg-blue-600/5 rounded-3xl border border-blue-600/10 flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-500 shrink-0">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-blue-400 uppercase tracking-widest mb-1">Coupon Preview</p>
              <p className="text-sm text-zinc-400 font-medium">This coupon will give <span className="text-white font-bold">25% OFF</span> to customers on orders above <span className="text-white font-bold">$0.00</span>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
