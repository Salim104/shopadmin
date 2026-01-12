"use client";

import React from 'react';
import { 
  User,
  ArrowLeft,
  Save,
  Mail,
  Shield,
  Camera
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function NewUserPage() {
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
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Add New User</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Create a new administrator or customer account.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-white/5 bg-[#0d121f] text-zinc-400 font-black uppercase tracking-widest text-[10px] px-8 hover:bg-rose-500/10 hover:text-rose-500 transition-all">
            Discard
          </Button>
          <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-blue-500/20">
            <Save className="w-4 h-4 mr-2" /> Save User
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-500" /> Account Details
            </h3>
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Full Name</label>
                  <Input placeholder="e.g. John Doe" className="h-14 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Role</label>
                  <select className="w-full h-14 bg-white/5 border border-white/5 rounded-xl px-4 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all">
                    <option className="bg-[#0d121f]">User</option>
                    <option className="bg-[#0d121f]">Manager</option>
                    <option className="bg-[#0d121f]">Super Admin</option>
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
                  <Input placeholder="user@example.com" className="h-14 pl-12 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Temporary Password</label>
                <Input type="password" placeholder="••••••••" className="h-14 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30" />
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-500" /> profile Picture
            </h3>
            <div className="flex flex-col items-center gap-8 py-4">
              <div className="relative group cursor-pointer">
                <Avatar className="w-40 h-40 border-4 border-blue-600/20 ring-4 ring-white/5">
                  <AvatarFallback className="text-4xl font-black bg-white/5 text-zinc-500">?</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Upload Profile Photo</p>
                <p className="text-[9px] font-medium text-zinc-600 uppercase max-w-[200px]">Photo should be at least 400x400px and under 2MB.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
