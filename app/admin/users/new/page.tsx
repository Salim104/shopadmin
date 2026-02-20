"use client";

import React from 'react';
import { User, ArrowLeft, Save, Mail, Camera } from 'lucide-react';
import { Card } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback } from "@/components/shared/ui/avatar";
import { useAdminStore } from "@/lib/store";

export default function NewUserPage() {
  const router = useRouter();
  const { addUser } = useAdminStore();
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    role: 'User',
    email: '',
    password: '',
  });

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    addUser({
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    });
    setLoading(false);
    router.push('/admin/users');
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 duration-700 max-w-4xl mx-auto pb-10 pt-10 px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-12 w-12 bg-card border border-border text-muted-foreground hover:text-foreground rounded-xl"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Add New User</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Create a new administrator or customer account.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="h-12 border-border bg-card text-muted-foreground font-black uppercase tracking-widest text-[10px] px-8 hover:bg-destructive/10 hover:text-destructive transition-all" 
            onClick={() => router.back()}
          >
            Discard
          </Button>
          <Button 
            className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-primary/20"
            onClick={handleSubmit}
            disabled={loading || !formData.name || !formData.email}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save User</>}
          </Button>
        </div>
      </div>
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-8">
          <Card className="bg-card border-border p-8 shadow-xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <User className="w-4 h-4 text-primary" /> Account Details
            </h3>
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Full Name</label>
                  <Input 
                    placeholder="e.g. John Doe" 
                    className="h-14 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Role</label>
                  <select 
                    className="w-full h-14 bg-muted/50 border border-input rounded-xl px-4 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option className="bg-popover text-popover-foreground" value="User">User</option>
                    <option className="bg-popover text-popover-foreground" value="Manager">Manager</option>
                    <option className="bg-popover text-popover-foreground" value="Super Admin">Super Admin</option>
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    placeholder="user@example.com" 
                    className="h-14 pl-12 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Temporary Password</label>
                <Input 
                  type="password"
                  placeholder="••••••••"
                  className="h-14 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>
          </Card>
        </div>
        <div className="md:col-span-2 space-y-8">
          <Card className="bg-card border-border p-8 shadow-xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-500" /> Profile Picture
            </h3>
            <div className="flex flex-col items-center gap-8 py-4">
              <div className="relative group cursor-pointer">
                <Avatar className="w-40 h-40 border-4 border-primary/20 ring-4 ring-border">
                  <AvatarFallback className="text-4xl font-black bg-muted text-muted-foreground">?</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Upload Profile Photo</p>
                <p className="text-[9px] font-medium text-muted-foreground uppercase max-w-[200px]">Photo should be at least 400x400px and under 2MB.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
