"use client";

import React, { useEffect } from 'react';
import { 
  User,
  ArrowLeft,
  Save,
  Mail,
  Shield,
  Camera,
  Ban
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useParams } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAdminStore } from "@/lib/store";

export default function EditUserPage() {
  const router = useRouter();
  const params = useParams();
  const { users, updateUser } = useAdminStore();
  const [loading, setLoading] = React.useState(false);

  const user = users.find(u => u.id === params.id);

  const [formData, setFormData] = React.useState({
    name: '',
    role: '',
    email: '',
    status: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        role: user.role,
        email: user.email,
        status: user.status,
      });
    }
  }, [user]);

  if (!user) {
    return <div className="p-10 text-foreground text-center">User not found</div>;
  }

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    updateUser(user.id, {
      name: formData.name,
      role: formData.role,
      email: formData.email,
      status: formData.status as 'active' | 'inactive',
    });

    setLoading(false);
    router.push('/users');
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 duration-700 max-w-4xl mx-auto pb-10">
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
            <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Edit User</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Manage user permissions and details.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-border bg-card text-muted-foreground font-black uppercase tracking-widest text-[10px] px-8 hover:bg-rose-500/10 hover:text-rose-500 transition-all" onClick={() => router.back()}>
            Discard
          </Button>
          <Button 
            className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-blue-500/20"
            onClick={handleSubmit}
            disabled={loading || !formData.name || !formData.email}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-500" /> Account Details
            </h3>
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Full Name</label>
                  <Input 
                    placeholder="e.g. John Doe" 
                    className="h-14 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-blue-500/30"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Role</label>
                  <select 
                    className="w-full h-14 bg-muted/50 border border-input rounded-xl px-4 text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option className="bg-popover" value="User">User</option>
                    <option className="bg-popover" value="Manager">Manager</option>
                    <option className="bg-popover" value="Super Admin">Super Admin</option>
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                  <Input 
                    placeholder="user@example.com" 
                    className="h-14 pl-12 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-blue-500/30"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Account Status</label>
                <div className="flex gap-4">
                   <Button 
                    type="button"
                    variant={formData.status === 'active' ? 'default' : 'outline'}
                    className={formData.status === 'active' ? 'bg-emerald-600 hover:bg-emerald-700' : 'border-border bg-card text-muted-foreground'}
                    onClick={() => setFormData({...formData, status: 'active'})}
                   >
                    Active
                   </Button>
                   <Button 
                    type="button"
                    variant={formData.status === 'inactive' ? 'destructive' : 'outline'}
                    className={formData.status === 'inactive' ? '' : 'border-border bg-card text-muted-foreground'}
                    onClick={() => setFormData({...formData, status: 'inactive'})}
                   >
                    In-active
                   </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-500" /> Profile Picture
            </h3>
            <div className="flex flex-col items-center gap-8 py-4">
              <div className="relative group cursor-pointer">
                <Avatar className="w-40 h-40 border-4 border-blue-600/20 ring-4 ring-border">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                  <AvatarFallback className="text-4xl font-black bg-muted text-muted-foreground">?</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Update Photo</p>
              </div>
            </div>
          </Card>

           <Card className="bg-card border-border p-8 shadow-2xl border-l-4 border-l-rose-500">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
              <Ban className="w-4 h-4 text-rose-500" /> Danger Zone
            </h3>
            <p className="text-xs text-muted-foreground mb-6">Once you delete a user, there is no going back. Please be certain.</p>
            <Button variant="destructive" className="w-full font-bold uppercase tracking-widest text-[10px]">
              Delete User
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
