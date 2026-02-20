"use client";

import React from 'react';
import { 
  Plus,
  ArrowLeft,
  Upload,
  Layers,
  Save,
  Trash2
} from 'lucide-react';
import { Card } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useRouter } from 'next/navigation';
import { useAdminStore } from "@/lib/store";

export default function NewCategoryPage() {
  const router = useRouter();
  const { addCategory } = useAdminStore();
  const [loading, setLoading] = React.useState(false);
  const [name, setName] = React.useState('');

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    addCategory({
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      count: 0,
      image: "https://images.unsplash.com/photo-1544457078-69411a1b0be0?w=100&q=80", // Default mock image
      createdAt: new Date().toISOString()
    } as any);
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
            <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Create Category</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Add a new collection to your storefront.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-border bg-card text-muted-foreground font-black uppercase tracking-widest text-[10px] px-8 hover:bg-destructive/10 hover:text-destructive transition-all" onClick={() => router.back()}>
            Discard
          </Button>
          <Button 
            className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-primary/20"
            onClick={handleSubmit}
            disabled={loading || !name}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Category</>}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" /> Category Details            </h3>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Category Name</label>
                <Input 
                  placeholder="e.g. Winter Collection" 
                  className="h-14 bg-muted/50 border-input text-base font-bold text-foreground focus-visible:ring-primary/30"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Description (Optional)</label>
                <textarea 
                  className="w-full min-h-[150px] bg-muted/50 border border-input rounded-xl p-4 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground"
                  placeholder="Tell customers about this category..."
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="bg-card border-border p-8 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-2">
              <Upload className="w-4 h-4 text-emerald-500" /> Category Image            </h3>
            <div className="space-y-6">
              <div className="aspect-square border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-4 bg-muted/50 hover:border-primary/30 hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary group cursor-pointer relative overflow-hidden">
                <Upload className="w-10 h-10 group-hover:scale-110 transition-transform" />
                <div className="text-center px-4">
                  <p className="text-[10px] font-black uppercase tracking-widest">Drop image here</p>
                  <p className="text-[9px] font-bold text-muted-foreground uppercase mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Image Requirements</p>
                <ul className="space-y-2">
                  {['High quality image', 'Transparent background', 'Aspect ratio 1:1 preferred'].map((req, i) => (
                    <li key={i} className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground">
                      <div className="w-1 h-1 bg-primary rounded-full" /> {req}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
