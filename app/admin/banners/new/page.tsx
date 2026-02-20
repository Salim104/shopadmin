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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useRouter } from 'next/navigation';
import { useAdminStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function NewBannerPage() {
  const router = useRouter();
  const { addBanner } = useAdminStore();
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '',
    link: '',
    status: 'active',
  });

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    addBanner({
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      status: 'active', // Default to active for new banners
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&q=80", // Default mock image
      createdAt: new Date().toISOString().split('T')[0]
    } as any);
    setLoading(false);
    router.push('/admin/banners');
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 duration-700 max-w-5xl mx-auto pb-10">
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
            <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Add New Banner</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Configure your storefront hero section.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-border bg-card text-muted-foreground font-black uppercase tracking-widest text-[10px] px-8 hover:bg-destructive/10 hover:text-destructive transition-all" onClick={() => router.back()}>
            Discard
          </Button>
          <Button 
            className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-primary/20"
            onClick={handleSubmit}
            disabled={loading || !formData.title}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Banner</>}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-primary" /> Banner Content
            </h3>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Banner Title</label>
                <Input 
                  placeholder="e.g. Summer Collection 2026" 
                  className="h-14 bg-muted/50 border-input text-base font-bold text-foreground focus-visible:ring-primary/30"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Target URL (Link)</label>
                <div className="relative group">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    placeholder="/collections/summer" 
                    className="h-14 pl-12 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30"
                    value={formData.link}
                    onChange={(e) => setFormData({...formData, link: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-6 flex items-center gap-2">
              <Monitor className="w-4 h-4 text-emerald-500" /> Visibility
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Active Status</span>
                <div className="w-10 h-5 bg-primary rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <Upload className="w-4 h-4 text-purple-500" /> Banner Image
            </h3>
            <div className="aspect-[21/9] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center gap-6 bg-muted/50 hover:border-primary/30 hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary group cursor-pointer relative overflow-hidden">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-all">
                <Upload className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-center px-4">
                <p className="text-xs font-black uppercase tracking-widest">Upload Banner</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase mt-2">Recommended: 1920x600 px</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
