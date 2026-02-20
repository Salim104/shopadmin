"use client";

import React, { useEffect } from 'react';
import { 
  ArrowLeft,
  Save,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  Monitor
} from 'lucide-react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useParams } from 'next/navigation';
import { useAdminStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function EditBannerPage() {
  const router = useRouter();
  const params = useParams();
  const { banners, updateBanner } = useAdminStore();
  const [loading, setLoading] = React.useState(false);

  const banner = banners.find(b => b.id === params.id);

  const [formData, setFormData] = React.useState({
    title: '',
    status: '',
  });

  useEffect(() => {
    if (banner) {
      setFormData({
        title: banner.title,
        status: banner.status,
      });
    }
  }, [banner]);

  if (!banner) {
    return <div className="p-10 text-foreground text-center">Banner not found</div>;
  }

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    updateBanner(banner.id, {
      title: formData.title,
      status: formData.status as 'active' | 'inactive',
    });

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
            <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Edit Banner</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Update storefront banner configuration.</p>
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
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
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
                    defaultValue="/collections/summer" 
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
                <div 
                  className={cn(
                    "w-10 h-5 rounded-full relative cursor-pointer transition-colors",
                    formData.status === 'active' ? "bg-primary" : "bg-muted"
                  )}
                  onClick={() => setFormData({...formData, status: formData.status === 'active' ? 'inactive' : 'active'})}
                >
                  <div className={cn(
                    "absolute top-1 w-3 h-3 bg-white rounded-full transition-transform",
                    formData.status === 'active' ? "right-1" : "left-1"
                  )} />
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
               {banner.image ? (
                 <img src={banner.image} alt="Banner" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-20 transition-opacity" />
               ) : null}
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-all z-10">
                <Upload className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-center px-4 z-10">
                <p className="text-xs font-black uppercase tracking-widest">Change Banner</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase mt-2">Recommended: 1920x600 px</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
