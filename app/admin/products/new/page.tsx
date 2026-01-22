"use client";

import React, { useState } from 'react';
import { 
  ArrowLeft,
  Save,
  Image as ImageIcon,
  Upload,
  Plus,
  Trash2,
  Check,
  ChevronDown,
  Monitor,
  Footprints,
  Smartphone,
  Shirt
} from 'lucide-react';
import { Card } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useRouter } from 'next/navigation';
import { cn } from "@/lib/utils";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Badge } from "@/components/shared/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shared/ui/select";
import { Switch } from "@/components/shared/ui/switch";

const FOOTWEAR_SIZES = ['3', '3.5', '4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'];
const STORAGE_OPTIONS = ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '2 TB'];

export default function NewProductPage() {
  const router = useRouter();
  const addProduct = useMutation(api.products.create);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<'electronics' | 'footwear'>('electronics');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '',
    collection: '', // Footwear
    modelNumber: '', // Electronics
    description: '',
    basePrice: '',
    salePrice: '',
    chargeTax: true,
    sku: '',
    stock: '',
    status: 'active',
    visibility: 'public',
  });

  // Dynamic Fields
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedStorage, setSelectedStorage] = useState<string>('');
  const [colorways, setColorways] = useState<{name: string, value: string}[]>([
    { name: 'Midnight Black', value: '#000000' }
  ]);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const stockNum = Number(formData.stock);
      const status = stockNum === 0 ? 'Out of Stock' as const : stockNum < 10 ? 'Low Stock' as const : 'In Stock' as const;
      
      await addProduct({
        name: formData.name,
        sku: formData.sku,
        category: formData.category || (type === 'electronics' ? 'Electronics' : 'Footwear'),
        price: Number(formData.basePrice),
        stock: stockNum,
        status,
        image: type === 'electronics' 
          ? 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400&q=80' 
          : 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
        description: formData.description || undefined,
        brand: formData.brand || undefined,
        collection: type === 'footwear' ? formData.collection || undefined : undefined,
        modelNumber: type === 'electronics' ? formData.modelNumber || undefined : undefined,
        storage: type === 'electronics' && selectedStorage ? [selectedStorage] : undefined,
        sizes: type === 'footwear' && selectedSizes.length > 0 ? selectedSizes : undefined,
        colors: type === 'footwear' && colorways.length > 0 ? colorways.map(c => c.name) : undefined,
      });
      router.push('/products');
    } catch (error) {
      console.error('Error creating product:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 p-6 font-sans">
      <div className="max-w-[1400px] mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="w-5 h-5 text-zinc-400" />
            </Button>
            <h1 className="text-xl font-bold">Add New Product</h1>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="ghost" className="text-zinc-400 hover:text-white" onClick={() => router.back()}>Discard</Button>
             <Button 
               className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              onClick={handleSubmit}
              disabled={loading || !formData.name}
             >
               {loading ? 'Publishing...' : 'Publish Product'}
             </Button>
          </div>
        </div>

        {/* Toggle & Main Layout */}
        <div className="grid grid-cols-12 gap-8">
          
          {/* Left Column (Main Form) */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            
            {/* Custom Mode Toggle */}
            <div className="bg-[#18181b] p-1 rounded-lg inline-flex w-auto border border-zinc-800">
              <button
                onClick={() => setType('electronics')}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all",
                  type === 'electronics' ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                <Monitor className="w-4 h-4" /> Tech & Electronics
              </button>
              <button
                onClick={() => setType('footwear')}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all",
                  type === 'footwear' ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                <Footprints className="w-4 h-4" /> Footwear & Fashion
              </button>
            </div>

            {/* Product Gallery */}
            <Card className="bg-[#121215] border-zinc-800 p-6">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">Product Gallery</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="aspect-square bg-[#18181b] border-2 border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center text-zinc-500 hover:border-blue-500/50 hover:text-blue-500 transition-all cursor-pointer">
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span className="text-xs font-medium">Main Image</span>
                </div>
                {[1, 2, 3].map(i => (
                  <div key={i} className="aspect-square bg-[#18181b] border-2 border-dashed border-zinc-800 rounded-xl flex items-center justify-center text-zinc-600 hover:border-zinc-700 transition-all cursor-pointer">
                    <Plus className="w-6 h-6" />
                  </div>
                ))}
              </div>
            </Card>

            {/* General Info */}
            <Card className="bg-[#121215] border-zinc-800 p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400">Product Name</label>
                  <Input 
                    className="bg-[#18181b] border-zinc-800 focus-visible:ring-blue-600"
                    placeholder={type === 'electronics' ? "e.g., UltraBook X15" : "e.g. Phantom Runner X"}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400">Brand</label>
                  <Input 
                    className="bg-[#18181b] border-zinc-800 focus-visible:ring-blue-600"
                    placeholder={type === 'electronics' ? "e.g., TechCorp" : "e.g. Apex Athletics"}
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400">Category</label>
                  <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                    <SelectTrigger className="bg-[#18181b] border-zinc-800 text-zinc-300">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181b] border-zinc-800 text-zinc-300">
                      {type === 'electronics' ? (
                        <>
                          <SelectItem value="Smartphones">Smartphones</SelectItem>
                          <SelectItem value="Laptops">Laptops</SelectItem>
                          <SelectItem value="Audio">Audio</SelectItem>
                          <SelectItem value="Accessories">Accessories</SelectItem>
                        </>
                      ) : (
                        <>
                          <SelectItem value="Running">Running</SelectItem>
                          <SelectItem value="Casual">Casual</SelectItem>
                          <SelectItem value="Basketball">Basketball</SelectItem>
                          <SelectItem value="Formal">Formal</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400">
                    {type === 'electronics' ? 'Model Number' : 'Collection'}
                  </label>
                  <Input 
                    className="bg-[#18181b] border-zinc-800 focus-visible:ring-blue-600"
                    placeholder={type === 'electronics' ? "TX-2024" : "Summer 2024"}
                    value={type === 'electronics' ? formData.modelNumber : formData.collection}
                    onChange={(e) => type === 'electronics' 
                      ? setFormData({...formData, modelNumber: e.target.value}) 
                      : setFormData({...formData, collection: e.target.value})
                    }
                  />
                </div>
              </div>
            </Card>

            {/* Conditional Fields */}
            {type === 'electronics' ? (
              <Card className="bg-[#121215] border-zinc-800 p-6 space-y-6">
                 <div className="space-y-3">
                  <label className="text-xs font-bold text-zinc-400">Storage Capacity</label>
                  <div className="flex flex-wrap gap-3">
                    {STORAGE_OPTIONS.map(opt => (
                      <button
                        key={opt}
                        onClick={() => setSelectedStorage(opt)}
                        className={cn(
                          "px-4 py-2 rounded-md text-sm font-semibold transition-all border",
                          selectedStorage === opt
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "bg-[#18181b] border-zinc-800 text-zinc-400 hover:border-zinc-600"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                 </div>
                 <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400">Technical Specifications</label>
                  <textarea 
                    className="w-full min-h-[120px] bg-[#18181b] border border-zinc-800 rounded-md p-4 text-sm text-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-zinc-600"
                    placeholder="Enter processing power, display specs, battery life..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                 </div>
              </Card>
            ) : (
              <Card className="bg-[#121215] border-zinc-800 p-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-zinc-400">Size Selector (UK)</label>
                    <span className="textxs text-blue-500 font-bold cursor-pointer">Size Guide</span>
                  </div>
                  <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-9 gap-2">
                    {FOOTWEAR_SIZES.map(size => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={cn(
                          "h-10 rounded-md text-sm font-bold transition-all border flex items-center justify-center",
                          selectedSizes.includes(size)
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "bg-[#18181b] border-zinc-800 text-zinc-400 hover:border-zinc-600"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-zinc-400">Colorways</label>
                  <div className="space-y-2">
                    {colorways.map((cw, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-[#18181b] border border-zinc-800 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-md bg-zinc-800 flex items-center justify-center">
                            <ImageIcon className="w-4 h-4 text-zinc-500" />
                          </div>
                          <span className="text-sm font-medium text-zinc-200">{cw.name}</span>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-rose-500">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full justify-start text-blue-500 hover:text-blue-400 hover:bg-blue-500/10 pl-2">
                      <Plus className="w-4 h-4 mr-2" /> Add New Colorway
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400">Description</label>
                  <textarea 
                    className="w-full min-h-[120px] bg-[#18181b] border border-zinc-800 rounded-md p-4 text-sm text-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-zinc-600"
                    placeholder="Enter product highlights, materials, and heritage details..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                 </div>
              </Card>
            )}
          </div>

          {/* Right Column (Sidebar) */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            
            {/* Pricing */}
            <Card className="bg-[#121215] border-zinc-800 p-6 space-y-6">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Pricing</h3>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500">Base Price</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">$</span>
                  <Input 
                    type="number"
                    className="pl-8 bg-[#18181b] border-zinc-800 focus-visible:ring-blue-600 font-bold"
                    placeholder="0.00"
                    value={formData.basePrice}
                    onChange={(e) => setFormData({...formData, basePrice: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500">Sale Price (Optional)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">$</span>
                  <Input 
                    type="number"
                    className="pl-8 bg-[#18181b] border-zinc-800 focus-visible:ring-blue-600 font-bold"
                    placeholder="0.00"
                    value={formData.salePrice}
                    onChange={(e) => setFormData({...formData, salePrice: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch 
                   checked={formData.chargeTax}
                  onCheckedChange={(c) => setFormData({...formData, chargeTax: c})}
                />
                <label className="text-sm text-zinc-400">Charge tax on this product</label>
              </div>
            </Card>

            {/* Publishing */}
            <Card className="bg-[#121215] border-zinc-800 p-6 space-y-6">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Publishing</h3>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500">Status</label>
                <Select value={formData.status} onValueChange={(val) => setFormData({...formData, status: val})}>
                    <SelectTrigger className="bg-[#18181b] border-zinc-800 text-zinc-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181b] border-zinc-800 text-zinc-300">
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-zinc-500">Visibility</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-[#18181b] rounded-lg border border-blue-600/30">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="text-sm font-medium text-zinc-200">Public (All Customers)</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#18181b] rounded-lg border border-transparent opacity-50">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    <span className="text-sm font-medium text-zinc-200">Private (Admin only)</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 pt-2">
                <Button variant="outline" className="w-full border-zinc-700 bg-[#18181b] text-zinc-300 hover:text-white hover:bg-zinc-800">
                  Save as Draft
                </Button>
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 font-bold"
                  onClick={handleSubmit}
                  disabled={loading || !formData.name}
                >
                  Publish Product
                </Button>
              </div>
            </Card>

            {/* Inventory */}
            <Card className="bg-[#121215] border-zinc-800 p-6 space-y-6">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Inventory</h3>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500">SKU (Stock Keeping Unit)</label>
                <Input 
                    className="bg-[#18181b] border-zinc-800 focus-visible:ring-blue-600 uppercase font-mono text-xs tracking-wider"
                   placeholder="e.g. TECH-999-BLK"
                   value={formData.sku}
                   onChange={(e) => setFormData({...formData, sku: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500">In Stock</label>
                <Input 
                    type="number"
                   className="bg-[#18181b] border-zinc-800 focus-visible:ring-blue-600"
                   placeholder="0"
                   value={formData.stock}
                   onChange={(e) => setFormData({...formData, stock: e.target.value})}
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
