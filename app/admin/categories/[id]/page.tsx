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
import { Card } from "@/components/ui/card";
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
    return <div className="p-10 text-foreground text-center">Category not found</div>;
  }

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    updateCategory(category.id, {
      name: formData.name,
      count: Number(formData.count),
    });

    setLoading(false);
    router.push('/admin/categories');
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
            <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Edit Category</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Modify category details and organization.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-border bg-card text-muted-foreground font-black uppercase tracking-widest text-[10px] px-8 hover:bg-destructive/10 hover:text-destructive transition-all" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button 
            className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-primary/20"
            onClick={handleSubmit}
            disabled={loading || !formData.name}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" /> Category Details
            </h3>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Category Name</label>
                <Input 
                  placeholder="e.g. Electronics" 
                  className="h-14 bg-muted/50 border-input text-base font-bold text-foreground focus-visible:ring-primary/30"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Item Count (Manual Override)</label>
                <Input 
                  type="number"
                  placeholder="0" 
                  className="h-14 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30"
                  value={formData.count}
                  onChange={(e) => setFormData({...formData, count: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Description</label>
                <textarea 
                  className="w-full min-h-[120px] bg-muted/50 border border-input rounded-xl p-6 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground"
                  placeholder="Optional description for this category..."
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <Grid className="w-4 h-4 text-emerald-500" /> Cover Image
            </h3>
            <div className="flex flex-col items-center gap-8 py-4">
              <div className="aspect-video w-full border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-4 bg-muted/50 hover:border-primary/30 hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary group cursor-pointer relative overflow-hidden">
                <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-all">
                  <Upload className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-center px-4">
                  <p className="text-[10px] font-black uppercase tracking-widest">Update Cover</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-6 flex items-center gap-2">
              <Monitor className="w-4 h-4 text-purple-500" /> Visibility
            </h3>
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Status</span>
              <div className="w-10 h-5 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-primary-foreground rounded-full" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
