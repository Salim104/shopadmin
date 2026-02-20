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
  Shirt,
  Truck,
  ShieldCheck,
  Zap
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
import ImageUpload from "@/components/shared/ui/image-upload";

const FOOTWEAR_SIZES = ['3', '3.5', '4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'];
const STORAGE_OPTIONS = ['128 GB', '256 GB', '512 GB', '1 TB'];
const COLOR_OPTIONS = [
  { name: 'Midnight', value: '#1C1C1E' },
  { name: 'Purple', value: '#5B546A' },
  { name: 'Red', value: '#E30016' },
  { name: 'Gold', value: '#F5E1A4' },
  { name: 'Silver', value: '#F5F5F7' },
];

export default function NewProductPage() {
  const router = useRouter();
  const addProduct = useMutation(api.products.create);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<'electronics' | 'footwear'>('electronics');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    brand: 'Apple',
    category: 'Smartphones',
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
    deliveryInfo: '1-2 day',
    warrantyInfo: '1 year',
    inStockStatus: 'In Stock',
  });

  // Dynamic Fields
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedStorage, setSelectedStorage] = useState<string>('');
  const [colorways, setColorways] = useState<{name: string, value: string}[]>([
    { name: 'Midnight Black', value: '#000000' }
  ]);
  const [images, setImages] = useState<string[]>([]);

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
        image: images.length > 0 ? images[0] : (type === 'electronics' 
          ? 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400&q=80' 
          : 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80'),
        images: images.length > 0 ? images : undefined,
        description: formData.description || undefined,
        brand: formData.brand || undefined,
        collection: type === 'footwear' ? formData.collection || undefined : undefined,
        modelNumber: type === 'electronics' ? formData.modelNumber || undefined : undefined,
        storage: type === 'electronics' && selectedStorage ? [selectedStorage] : undefined,
        sizes: type === 'footwear' && selectedSizes.length > 0 ? selectedSizes : undefined,
        colors: type === 'footwear' && colorways.length > 0 ? colorways.map(c => c.name) : undefined,
      });
      router.push('/admin/products');
    } catch (error) {
      console.error('Error creating product:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6 font-sans">
      <div className="max-w-[1400px] mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="flex items-center justify-between sticky top-6 z-50 bg-background/80 backdrop-blur-md p-4 rounded-2xl border border-border shadow-2xl shadow-black/5">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </Button>
            <h1 className="text-xl font-bold">Add New Product</h1>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="ghost" className="text-muted-foreground hover:text-foreground" onClick={() => router.back()}>Discard</Button>
             <Button 
               className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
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
            <div className="bg-muted/50 p-1 rounded-lg inline-flex w-auto border border-border">
              <button
                onClick={() => setType('electronics')}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all",
                  type === 'electronics' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Monitor className="w-4 h-4" /> Tech & Electronics
              </button>
              <button
                onClick={() => setType('footwear')}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all",
                  type === 'footwear' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Footprints className="w-4 h-4" /> Footwear & Fashion
              </button>
            </div>

            {/* Product Gallery */}
            <Card className="bg-card border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Product Gallery</h3>
                <span className="text-[10px] text-muted-foreground">{images.length} images uploaded</span>
              </div>
              <ImageUpload 
                value={images}
                onChange={(url) => setImages((prev) => [...prev, url])}
                onRemove={(url) => setImages((prev) => prev.filter(i => i !== url))}
              />
            </Card>

            {/* General Info */}
            <Card className="bg-card border-border p-6 space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Monitor className="w-4 h-4 text-blue-500" />
                </div>
                <h3 className="text-sm font-bold text-foreground">Product Details</h3>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Product Name</label>
                    <Input 
                      className="bg-background border-border focus-visible:ring-primary h-11 text-sm"
                      placeholder={type === 'electronics' ? "e.g., Apple iPhone 14 Pro Max" : "e.g. Phantom Runner X"}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Brand</label>
                    <Input 
                      className="bg-background border-border focus-visible:ring-primary h-11 text-sm"
                      placeholder="e.g., Apple"
                      value={formData.brand}
                      onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Category</label>
                    <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                      <SelectTrigger className="bg-background border-border text-foreground h-11">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent className="bg-background border-border text-foreground">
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
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      {type === 'electronics' ? 'Model Number' : 'Collection'}
                    </label>
                    <Input 
                      className="bg-background border-border focus-visible:ring-primary h-11 text-sm"
                      placeholder={type === 'electronics' ? "A2894" : "Summer 2024"}
                      value={type === 'electronics' ? formData.modelNumber : formData.collection}
                      onChange={(e) => type === 'electronics' 
                        ? setFormData({...formData, modelNumber: e.target.value}) 
                        : setFormData({...formData, collection: e.target.value})
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Short Description</label>
                  <textarea 
                    className="w-full min-h-[100px] bg-background border border-border rounded-md p-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground resize-none"
                    placeholder="Brief overview for the storefront..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </div>
            </Card>

            {/* Pricing Section */}
            <Card className="bg-card border-border p-6 space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-emerald-500" />
                </div>
                <h3 className="text-sm font-bold text-foreground">Pricing & Offers</h3>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Regular Price</label>
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-bold">$</span>
                    <Input 
                      type="number"
                      className="pl-8 bg-background border-border focus-visible:ring-primary h-11 text-sm font-bold"
                      placeholder="0.00"
                      value={formData.basePrice}
                      onChange={(e) => setFormData({...formData, basePrice: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Sale Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-bold">$</span>
                    <Input 
                      type="number"
                      className="pl-8 bg-background border-border focus-visible:ring-emerald-600 h-11 text-sm font-bold text-emerald-500"
                      placeholder="Optional"
                      value={formData.salePrice}
                      onChange={(e) => setFormData({...formData, salePrice: e.target.value})}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground italic">Leave empty if no discount is active</p>
                </div>
              </div>
            </Card>

            {/* Variants & Features (Conditional) */}
            {type === 'electronics' ? (
              <div className="space-y-6">
                {/* Storage & Color Variants */}
                <Card className="bg-card border-border p-6 space-y-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                      <Plus className="w-4 h-4 text-orange-500" />
                    </div>
                    <h3 className="text-sm font-bold text-foreground">Variants</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Select Available Colors</label>
                      <div className="flex flex-wrap gap-3">
                        {COLOR_OPTIONS.map(color => (
                          <button
                            key={color.name}
                            onClick={() => {
                              const exists = colorways.find(c => c.name === color.name);
                              if (exists) {
                                setColorways(colorways.filter(c => c.name !== color.name));
                              } else {
                                setColorways([...colorways, { name: color.name, value: color.value }]);
                              }
                            }}
                            className={cn(
                              "group flex items-center gap-2 px-3 py-2 rounded-lg border transition-all",
                              colorways.find(c => c.name === color.name)
                                ? "bg-primary/10 border-primary/50 text-primary"
                                : "bg-card border-border text-muted-foreground hover:border-foreground"
                            )}
                          >
                            <div 
                              className="w-4 h-4 rounded-full border border-border shadow-sm" 
                              style={{ backgroundColor: color.value }} 
                            />
                            <span className="text-xs font-bold">{color.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Storage Tier</label>
                      <div className="grid grid-cols-4 gap-3">
                        {STORAGE_OPTIONS.map(opt => (
                          <button
                            key={opt}
                            onClick={() => setSelectedStorage(opt)}
                            className={cn(
                              "h-11 rounded-lg text-xs font-bold transition-all border flex items-center justify-center",
                              selectedStorage === opt
                                ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                                : "bg-card border-border text-muted-foreground hover:border-foreground"
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Metadata / Trust Badges */}
                <Card className="bg-card border-border p-6 space-y-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4 text-purple-500" />
                    </div>
                    <h3 className="text-sm font-bold text-foreground">Storefront Metadata</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-muted-foreground" />
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Delivery</label>
                      </div>
                      <Input 
                        className="bg-background border-border focus-visible:ring-primary h-10 text-xs"
                        placeholder="e.g. 1-2 day"
                        value={formData.deliveryInfo}
                        onChange={(e) => setFormData({...formData, deliveryInfo: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-muted-foreground" />
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">In Stock</label>
                      </div>
                      <Select value={formData.inStockStatus} onValueChange={(val) => setFormData({...formData, inStockStatus: val})}>
                        <SelectTrigger className="bg-background border-border h-10 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-background border-border">
                          <SelectItem value="In Stock">In Stock</SelectItem>
                          <SelectItem value="Low Stock">Low Stock</SelectItem>
                          <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-muted-foreground" />
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Warranty</label>
                      </div>
                      <Input 
                        className="bg-background border-border focus-visible:ring-primary h-10 text-xs"
                        placeholder="e.g. 1 year"
                        value={formData.warrantyInfo}
                        onChange={(e) => setFormData({...formData, warrantyInfo: e.target.value})}
                      />
                    </div>
                  </div>
                </Card>
              </div>
            ) : (
              <Card className="bg-card border-border p-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-muted-foreground">Size Selector (UK)</label>
                    <span className="text-xs text-blue-500 font-bold cursor-pointer">Size Guide</span>
                  </div>
                  <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-9 gap-2">
                    {FOOTWEAR_SIZES.map(size => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={cn(
                          "h-10 rounded-md text-sm font-bold transition-all border flex items-center justify-center",
                          selectedSizes.includes(size)
                            ? "bg-primary border-primary text-primary-foreground"
                            : "bg-card border-border text-muted-foreground hover:border-foreground"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-muted-foreground">Colorways</label>
                  <div className="space-y-2">
                    {colorways.map((cw, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center" style={{ backgroundColor: cw.value }}>
                            {!cw.value && <ImageIcon className="w-4 h-4 text-muted-foreground" />}
                          </div>
                          <span className="text-sm font-medium text-foreground">{cw.name}</span>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => setColorways(colorways.filter((_, i) => i !== idx))}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full justify-start text-blue-500 hover:text-blue-400 hover:bg-blue-500/10 pl-2">
                      <Plus className="w-4 h-4 mr-2" /> Add New Colorway
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Right Column (Sidebar) */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            
            {/* Sidebar Cards */}
            <div className="space-y-6">
              {/* Publishing */}
              <Card className="bg-card border-border p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Publishing</h3>
                  <Badge className="bg-blue-500/10 text-blue-500 border-none text-[10px]">Auto-saved</Badge>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Status</label>
                    <Select value={formData.status} onValueChange={(val) => setFormData({...formData, status: val})}>
                      <SelectTrigger className="bg-background border-border text-foreground h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background border-border text-foreground">
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Visibility</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="flex items-center justify-center h-10 rounded-lg bg-card border border-primary/50 text-xs font-bold text-primary">Public</button>
                      <button className="flex items-center justify-center h-10 rounded-lg bg-card border border-border text-xs font-bold text-muted-foreground">Private</button>
                    </div>
                  </div>
                </div>
                <div className="pt-2">
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 font-bold h-11"
                    onClick={handleSubmit}
                    disabled={loading || !formData.name}
                  >
                    {loading ? 'Publishing...' : 'Publish Product'}
                  </Button>
                </div>
              </Card>

              {/* Inventory */}
              <Card className="bg-card border-border p-6 space-y-6">
                <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Inventory Management</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">SKU</label>
                    <Input 
                      className="bg-background border-border focus-visible:ring-primary uppercase font-mono text-xs tracking-wider h-10"
                      placeholder="e.g. IPH-14-PM-PUR"
                      value={formData.sku}
                      onChange={(e) => setFormData({...formData, sku: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Initial Stock Qty</label>
                    <Input 
                      type="number"
                      className="bg-background border-border focus-visible:ring-primary h-10"
                      placeholder="0"
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <Switch 
                      checked={formData.chargeTax}
                      onCheckedChange={(c) => setFormData({...formData, chargeTax: c})}
                    />
                    <label className="text-xs text-muted-foreground">Track stock levels</label>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
