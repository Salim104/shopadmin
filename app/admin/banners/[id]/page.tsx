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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useParams } from 'next/navigation';
import { useAdminStore } from "@/lib/store";

export default function EditBannerPage() {
  const router = useRouter();
  const params = useParams();
  const { banners, updateBanner } = useAdminStore();
  const [loading, setLoading] = React.useState(false);

  const banner = banners.find(b => b.id === params.id);

  const [formData, setFormData] = React.useState({
    title: '',
    status: '',
    // link: '', // not in store yet, will just manage local state for form continuity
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
    return <div className="p-10 text-white text-center">Banner not found</div>;
  }

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    updateBanner(banner.id, {
      title: formData.title,
      status: formData.status as 'active' | 'inactive',
    });

    setLoading(false);
    router.push('/banners');
  };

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
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Edit Banner</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Update storefront banner configuration.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-white/5 bg-[#0d121f] text-zinc-400 font-black uppercase tracking-widest text-[10px] px-8 hover:bg-rose-500/10 hover:text-rose-500 transition-all" onClick={() => router.back()}>
            Discard
          </Button>
          <Button 
            className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-blue-500/20"
            onClick={handleSubmit}
            disabled={loading || !formData.title}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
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
                <Input 
                  placeholder="e.g. Summer Collection 2026" 
                  className="h-14 bg-white/5 border-white/5 text-base font-bold text-white focus-visible:ring-blue-500/30"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Target URL (Link)</label>
                <div className="relative group">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
                  <Input 
                    placeholder="/collections/summer" 
                    className="h-14 pl-12 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30"
                    defaultValue="/collections/summer" // Static default for now as store schema doesn't have link
                  />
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
                <div 
                  className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${formData.status === 'active' ? 'bg-blue-600' : 'bg-zinc-700'}`}
                  onClick={() => setFormData({...formData, status: formData.status === 'active' ? 'inactive' : 'active'})}
                >
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-transform ${formData.status === 'active' ? 'right-1' : 'left-1'}`} />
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
               {/* Display current image if available (mock logic) */}
               {banner.image ? (
                 <img src={banner.image} alt="Banner" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-20 transition-opacity" />
               ) : null}
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-blue-600/20 transition-all z-10">
                <Upload className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-center px-4 z-10">
                <p className="text-xs font-black uppercase tracking-widest">Change Banner</p>
                <p className="text-[10px] font-bold text-zinc-500 uppercase mt-2">Recommended: 1920x600 px</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
