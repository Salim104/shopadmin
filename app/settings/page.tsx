"use client";

import React from 'react';
import { 
  User,
  Bell,
  Lock,
  Globe,
  Palette,
  Shield,
  CreditCard,
  Mail,
  Save,
  Camera
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-700 max-w-5xl mx-auto pb-10">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Settings</h1>
          <p className="text-zinc-500 font-medium">Manage your account settings and store preferences.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 px-8 font-black uppercase tracking-widest text-xs h-12">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-[#0d121f] border border-white/5 p-1 h-14 mb-8">
          <TabsTrigger value="profile" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white h-full px-8 text-xs font-black uppercase tracking-widest text-zinc-500">
            <User className="w-4 h-4 mr-2" /> Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white h-full px-8 text-xs font-black uppercase tracking-widest text-zinc-500">
            <Bell className="w-4 h-4 mr-2" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white h-full px-8 text-xs font-black uppercase tracking-widest text-zinc-500">
            <Lock className="w-4 h-4 mr-2" /> Security
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white h-full px-8 text-xs font-black uppercase tracking-widest text-zinc-500">
            <CreditCard className="w-4 h-4 mr-2" /> Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
          {/* Profile Header */}
          <Card className="bg-[#0d121f] border-white/5 p-10 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px] -mr-32 -mt-32" />
            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
              <div className="relative group cursor-pointer">
                <Avatar className="w-32 h-32 border-4 border-blue-600/20 ring-4 ring-white/5">
                  <AvatarImage src="https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff&size=200" />
                  <AvatarFallback className="text-4xl font-black">AU</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-black text-white uppercase tracking-tight">Admin User</h3>
                <p className="text-zinc-500 font-bold tracking-widest mt-1 uppercase text-xs">Super Administrator • San Francisco, CA</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-6">
                  <Badge className="bg-blue-600/10 text-blue-500 border-none font-black px-4 py-1.5 uppercase text-[10px] tracking-widest">Active</Badge>
                  <Badge className="bg-emerald-600/10 text-emerald-500 border-none font-black px-4 py-1.5 uppercase text-[10px] tracking-widest">Verified</Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Personal Information */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-[#0d121f] border-white/5 p-8">
              <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-500" /> Personal Info
              </h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Full Name</label>
                  <Input defaultValue="Admin User" className="h-12 bg-white/5 border-white/5 text-sm font-bold focus-visible:ring-blue-500/30" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Email Address</label>
                  <Input defaultValue="admin@lumina-dash.com" className="h-12 bg-white/5 border-white/5 text-sm font-bold focus-visible:ring-blue-500/30" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Phone Number</label>
                  <Input defaultValue="+1 (555) 000-0000" className="h-12 bg-white/5 border-white/5 text-sm font-bold focus-visible:ring-blue-500/30" />
                </div>
              </div>
            </Card>

            <Card className="bg-[#0d121f] border-white/5 p-8">
              <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-500" /> Regional Settings
              </h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Language</label>
                  <Input defaultValue="English (US)" className="h-12 bg-white/5 border-white/5 text-sm font-bold focus-visible:ring-blue-500/30" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Time Zone</label>
                  <Input defaultValue="Pacific Time (PT)" className="h-12 bg-white/5 border-white/5 text-sm font-bold focus-visible:ring-blue-500/30" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Currency</label>
                  <Input defaultValue="USD ($)" className="h-12 bg-white/5 border-white/5 text-sm font-bold focus-visible:ring-blue-500/30" />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="animate-in fade-in duration-500">
           <Card className="bg-[#0d121f] border-white/5 p-8">
              <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">Notification Preferences</h3>
              <p className="text-zinc-500 font-bold mb-8 uppercase tracking-widest text-[10px]">Customize how you want to be alerted for store activities.</p>
              <div className="space-y-6">
                {[
                  { title: 'Email Notifications', desc: 'Receive daily sales summaries and alerts.' },
                  { title: 'SMS Alerts', desc: 'Critical stock alerts and security warnings.' },
                  { title: 'Push Notifications', desc: 'Real-time order and user activity alerts.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all cursor-pointer group">
                    <div>
                      <h4 className="text-sm font-black text-white uppercase tracking-widest group-hover:text-blue-400 transition-colors">{item.title}</h4>
                      <p className="text-xs text-zinc-500 font-bold mt-1">{item.desc}</p>
                    </div>
                    <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
