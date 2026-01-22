"use client";

import React, { useEffect } from 'react';
import { 
  Package,
  ArrowLeft,
  Upload,
  Save,
  Tag,
  DollarSign,
  Box,
  Monitor
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useParams } from 'next/navigation';
import { useAdminStore } from "@/lib/store";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const { products, updateProduct } = useAdminStore();
  const [loading, setLoading] = React.useState(false);

  const product = products.find(p => p.id === params.id);

  const [formData, setFormData] = React.useState({
    name: '',
    sku: '',
    category: '',
    price: '',
    stock: '',
    // description: '', // Not in store yet, assuming generic
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        sku: product.sku,
        category: product.category,
        price: product.price.toString(),
        stock: product.stock.toString(),
      });
    }
  }, [product]);

  if (!product) {
    return <div className="p-10 text-white text-center">Product not found</div>;
  }

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    updateProduct(product.id, {
      name: formData.name,
      sku: formData.sku,
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
      status: Number(formData.stock) > 10 ? 'In Stock' : Number(formData.stock) > 0 ? 'Low Stock' : 'Out of Stock',
    });

    setLoading(false);
    router.push('/products');
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 duration-700 max-w-6xl mx-auto pb-10">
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
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Edit Product</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Update product details and inventory.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-white/5 bg-[#0d121f] text-zinc-400 font-black uppercase tracking-widest text-[10px] px-8 hover:bg-rose-500/10 hover:text-rose-500 transition-all" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button 
            className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-blue-500/20"
            onClick={handleSubmit}
            disabled={loading || !formData.name || !formData.price}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <Tag className="w-4 h-4 text-blue-500" /> Basic Information
            </h3>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Product Name</label>
                <Input 
                  placeholder="e.g. Wireless Noise Canceling Headphones" 
                  className="h-14 bg-white/5 border-white/5 text-base font-bold text-white focus-visible:ring-blue-500/30"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">SKU (Stock Keeping Unit)</label>
                  <Input 
                    placeholder="SKU-88219" 
                    className="h-14 bg-white/5 border-white/5 text-sm font-bold text-white focus-visible:ring-blue-500/30 uppercase"
                    value={formData.sku}
                    onChange={(e) => setFormData({...formData, sku: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Category</label>
                  <select 
                    className="w-full h-14 bg-white/5 border border-white/5 rounded-xl px-4 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option className="bg-[#0d121f]">Select Category</option>
                    <option className="bg-[#0d121f]">Electronics</option>
                    <option className="bg-[#0d121f]">Footwear</option>
                    <option className="bg-[#0d121f]">Fashion</option>
                    <option className="bg-[#0d121f]">Furniture</option>
                    <option className="bg-[#0d121f]">Accessories</option>
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Product Description</label>
                <textarea 
                  className="w-full min-h-[200px] bg-white/5 border border-white/5 rounded-xl p-6 text-sm font-medium text-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
                  placeholder="Describe your product features, materials, and benefits..."
                />
              </div>
            </div>
          </Card>

          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-500" /> Pricing & Stock
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Base Price ($)</label>
                <Input 
                  type="number" 
                  placeholder="299.00" 
                  className="h-14 bg-white/5 border-white/5 text-lg font-black text-white focus-visible:ring-blue-500/30"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Stock Quantity</label>
                <Input 
                  type="number" 
                  placeholder="100" 
                  className="h-14 bg-white/5 border-white/5 text-lg font-black text-white focus-visible:ring-blue-500/30"
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -mr-16 -mt-16" />
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
              <Upload className="w-4 h-4 text-purple-500" /> Media
            </h3>
            <div className="space-y-6">
              <div className="aspect-square border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center gap-6 bg-white/5 hover:border-blue-500/30 hover:bg-blue-600/5 transition-all text-zinc-600 hover:text-blue-400 group cursor-pointer relative overflow-hidden">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-blue-600/20 transition-all">
                  <Upload className="w-8 h-8 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-center px-4">
                  <p className="text-xs font-black uppercase tracking-widest">Upload Images</p>
                  <p className="text-[10px] font-bold text-zinc-500 uppercase mt-2">Up to 4 images allowed</p>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-white/5 border border-white/5 rounded-xl flex items-center justify-center text-zinc-700">
                    <Monitor className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Box className="w-4 h-4 text-amber-500" /> Organization
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Visibility</span>
                <Badge className="bg-emerald-500/10 text-emerald-500 border-none font-black px-4 py-1 uppercase text-[9px] tracking-widest">Visible</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">New Arrival</span>
                <div className="w-10 h-5 bg-blue-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
