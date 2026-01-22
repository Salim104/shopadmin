"use client";

import React, { useEffect } from 'react';
import { 
  ArrowLeft,
  Save,
  Grid,
  Upload,
  Layers,
  Monitor
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useParams } from 'next/navigation';
import { useAdminStore } from "@/lib/store";

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  const { categories, updateCategory } = useAdminStore();
  const [loading, setLoading] = React.useState(false);

  const category = categories.find(c => c.id === params.id);

  const [formData, setFormData] = React.useState({
    name: '',
    count: '',
  });

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        count: category.count.toString(),
      });
    }
  }, [category]);

  if (!category) {
    return <div className="p-10 text-white text-center">Category not found</div>;
  }

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    updateCategory(category.id, {
      name: formData.name,
      count: Number(formData.count),
    });

    setLoading(false);
    router.push('/categories');
  };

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
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Edit Category</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Modify category details and organization.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-white/5 bg-[#0d121f] text-zinc-400 font-black uppercase tracking-widest text-[10px] px-8 hover:bg-rose-500/10 hover:text-rose-500 transition-all" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button 
            className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-blue-500/20"
            onClick={handleSubmit}
            disabled={loading || !formData.name}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-500" /> Category Details
            </h3>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Category Name</label>
                <Input 
                  placeholder="e.g. Electronics" 
                  className="h-14 bg-white/5 border-white/5 text-base font-bold text-white focus-visible:ring-blue-500/30"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Item Count (Manual Override)</label>
                <Input 
                  type="number"
                  placeholder="0" 
                  className="h-14 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30"
                  value={formData.count}
                  onChange={(e) => setFormData({...formData, count: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Description</label>
                <textarea 
                  className="w-full min-h-[120px] bg-white/5 border border-white/5 rounded-xl p-6 text-sm font-medium text-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
                  placeholder="Optional description for this category..."
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <Grid className="w-4 h-4 text-emerald-500" /> Cover Image
            </h3>
            <div className="flex flex-col items-center gap-8 py-4">
              <div className="aspect-video w-full border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center gap-4 bg-white/5 hover:border-blue-500/30 hover:bg-blue-600/5 transition-all text-zinc-600 hover:text-blue-400 group cursor-pointer relative overflow-hidden">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-blue-600/20 transition-all">
                  <Upload className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-center px-4">
                  <p className="text-[10px] font-black uppercase tracking-widest">Update Cover</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Monitor className="w-4 h-4 text-purple-500" /> Visibility
            </h3>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</span>
              <div className="w-10 h-5 bg-blue-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
