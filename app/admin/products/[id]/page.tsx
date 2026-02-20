"use client";

import React, { useState, useEffect } from 'react';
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
import { useRouter, useParams } from 'next/navigation';
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "convex/react";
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
import { Id } from "@/convex/_generated/dataModel";

const FOOTWEAR_SIZES = ['3', '3.5', '4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'];
const STORAGE_OPTIONS = ['128 GB', '256 GB', '512 GB', '1 TB'];

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as Id<"products">;
  
  const product = useQuery(api.products.get, { id: productId });
  const updateProduct = useMutation(api.products.update);
  
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<'electronics' | 'footwear'>('electronics');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '',
    collection: '',
    modelNumber: '',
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

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        brand: product.brand || '',
        category: product.category,
        collection: product.collection || '',
        modelNumber: product.modelNumber || '',
        description: product.description || '',
        basePrice: product.price.toString(),
        salePrice: '', // Assuming sale price not in schema yet or handled differently
        chargeTax: true,
        sku: product.sku,
        stock: product.stock.toString(),
        status: 'active',
        visibility: 'public',
        deliveryInfo: '1-2 day',
        warrantyInfo: '1 year',
        inStockStatus: product.status,
      });

      if (product.sizes) setSelectedSizes(product.sizes);
      if (product.storage && product.storage.length > 0) setSelectedStorage(product.storage[0]);
      if (product.colors) {
        // Mocking hex codes as colors array in schema currently only stores names
        setColorways(product.colors.map(c => ({ name: c, value: '#000000' })));
      }
      if (product.images) setImages(product.images);
      
      // Infer type
      if (product.category.toLowerCase().includes('footwear') || product.category.toLowerCase().includes('shoes')) {
        setType('footwear');
      } else {
        setType('electronics');
      }
    }
  }, [product]);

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
      
      await updateProduct({
        id: productId,
        name: formData.name,
        sku: formData.sku,
        category: formData.category || (type === 'electronics' ? 'Electronics' : 'Footwear'),
        price: Number(formData.basePrice),
        stock: stockNum,
        status: status,
        image: images[0] || '',
        images: images,
        brand: formData.brand,
        collection: formData.collection,
        modelNumber: formData.modelNumber,
        description: formData.description,
        storage: type === 'electronics' && selectedStorage ? [selectedStorage] : undefined,
        sizes: type === 'footwear' && selectedSizes.length > 0 ? selectedSizes : undefined,
        colors: type === 'footwear' && colorways.length > 0 ? colorways.map(c => c.name) : undefined,
      });
      router.push('/admin/products');
    } catch (error) {
      console.error('Error updating product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!product) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">Loading Product...</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-6 font-sans">
      <div className="max-w-[1400px] mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Edit Product</h1>
              <p className="text-xs text-muted-foreground font-medium">Update status and product information.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="ghost" className="text-muted-foreground hover:text-foreground" onClick={() => router.back()}>Cancel</Button>
             <Button 
               className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              onClick={handleSubmit}
              disabled={loading || !formData.name}
             >
               {loading ? "Updating..." : "Update Product"}
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          
          {/* Main Content */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            
            {/* Custom Mode Toggle */}
            <div className="bg-muted/50 p-1 rounded-lg inline-flex w-auto border border-border">
              <button
                onClick={() => setType('electronics')}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all",
                  type === 'electronics' ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Monitor className="w-4 h-4" /> Tech & Electronics
              </button>
              <button
                onClick={() => setType('footwear')}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all",
                  type === 'footwear' ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"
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
                      placeholder="e.g. iPhone 15 Pro Max"
                      className="bg-background border-border h-11 text-sm focus:ring-blue-500"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Brand / Manufacturer</label>
                    <Input 
                      placeholder="e.g. Apple"
                      className="bg-background border-border h-11 text-sm focus:ring-blue-500"
                      value={formData.brand}
                      onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Category</label>
                    <Select 
                      value={formData.category} 
                      onValueChange={(val) => setFormData({...formData, category: val})}
                    >
                      <SelectTrigger className="bg-background border-border h-11">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border text-popover-foreground">
                        {type === 'electronics' ? (
                          <>
                            <SelectItem value="Smartphones">Smartphones</SelectItem>
                            <SelectItem value="Laptops">Laptops</SelectItem>
                            <SelectItem value="Tablets">Tablets</SelectItem>
                            <SelectItem value="Accessories">Accessories</SelectItem>
                          </>
                        ) : (
                          <>
                            <SelectItem value="Running">Running</SelectItem>
                            <SelectItem value="Basketball">Basketball</SelectItem>
                            <SelectItem value="Lifestyle">Lifestyle</SelectItem>
                            <SelectItem value="Training">Training</SelectItem>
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
                      placeholder={type === 'electronics' ? "e.g. A2849" : "e.g. Retro Series"}
                      className="bg-background border-border h-11 text-sm focus:ring-blue-500"
                      value={type === 'electronics' ? formData.modelNumber : formData.collection}
                      onChange={(e) => setFormData({
                        ...formData, 
                        [type === 'electronics' ? 'modelNumber' : 'collection']: e.target.value
                      })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Description</label>
                  <textarea 
                    className="w-full bg-background border border-border rounded-md min-h-[120px] p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Short description of the product..."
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
                <h3 className="text-sm font-bold text-foreground">Pricing & Tax</h3>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Base Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input 
                      type="number"
                      className="bg-background border-border h-11 pl-7 text-sm focus:ring-blue-500"
                      placeholder="0.00"
                      value={formData.basePrice}
                      onChange={(e) => setFormData({...formData, basePrice: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Sale Price (Optional)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input 
                      type="number"
                      className="bg-background border-border h-11 pl-7 text-sm focus:ring-blue-500"
                      placeholder="0.00"
                      value={formData.salePrice}
                      onChange={(e) => setFormData({...formData, salePrice: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold">Charge Tax on this product</p>
                  <p className="text-[10px] text-muted-foreground font-medium">Automatically calculations tax during checkout.</p>
                </div>
                <Switch 
                  checked={formData.chargeTax}
                  onCheckedChange={(val) => setFormData({...formData, chargeTax: val})}
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>
            </Card>

            {/* Variants Section */}
            <Card className="bg-card border-border p-6 space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Plus className="w-4 h-4 text-purple-500" />
                </div>
                <h3 className="text-sm font-bold text-foreground">Product Variants</h3>
              </div>

              {type === 'electronics' ? (
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Storage Options</label>
                  <div className="flex flex-wrap gap-2">
                    {STORAGE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedStorage(opt)}
                        className={cn(
                          "px-4 py-2 rounded-lg text-xs font-bold border transition-all",
                          selectedStorage === opt 
                            ? "bg-blue-600 border-blue-600 text-white" 
                            : "bg-background border-border text-muted-foreground hover:border-zinc-700"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider text-purple-400">Available Sizes</label>
                    <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-12 gap-2">
                      {FOOTWEAR_SIZES.map((size) => (
                        <button
                          key={size}
                          onClick={() => toggleSize(size)}
                          className={cn(
                            "h-9 rounded-md text-[10px] font-black border transition-all flex items-center justify-center",
                            selectedSizes.includes(size) 
                              ? "bg-blue-600 border-blue-600 text-white" 
                              : "bg-background border-border text-muted-foreground hover:border-zinc-700"
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider text-purple-400">Color Options</label>
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold text-blue-500 px-2" onClick={() => setColorways([...colorways, { name: 'New Color', value: '#000000' }])}>
                        Add Colorway
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {colorways.map((cw, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-background p-2 rounded-lg border border-border">
                          <input 
                            type="color" 
                            value={cw.value} 
                            onChange={(e) => {
                              const newCw = [...colorways];
                              newCw[idx].value = e.target.value;
                              setColorways(newCw);
                            }}
                            className="bg-transparent w-8 h-8 rounded cursor-pointer" 
                          />
                          <Input 
                            className="h-8 border-none bg-transparent p-0 focus-visible:ring-0 text-xs font-bold"
                            value={cw.name}
                            onChange={(e) => {
                              const newCw = [...colorways];
                              newCw[idx].name = e.target.value;
                              setColorways(newCw);
                            }}
                          />
                          <button onClick={() => setColorways(colorways.filter((_, i) => i !== idx))}>
                            <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-rose-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* Metadata Section */}
            <Card className="bg-card border-border p-6 space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-orange-500" />
                </div>
                <h3 className="text-sm font-bold text-foreground">Additional Information</h3>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4 p-4 bg-background border border-border rounded-xl">
                  <div className="flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-blue-500" />
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Delivery Time</label>
                  </div>
                  <Select 
                    value={formData.deliveryInfo}
                    onValueChange={(val) => setFormData({...formData, deliveryInfo: val})}
                  >
                    <SelectTrigger className="bg-transparent border-none p-0 h-auto focus:ring-0">
                      <SelectValue placeholder="Select Time" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="1-2 day">1-2 Business Days</SelectItem>
                      <SelectItem value="3-5 day">3-5 Business Days</SelectItem>
                      <SelectItem value="7+ day">7+ Business Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4 p-4 bg-background border border-border rounded-xl">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Warranty Info</label>
                  </div>
                  <Select 
                    value={formData.warrantyInfo}
                    onValueChange={(val) => setFormData({...formData, warrantyInfo: val})}
                  >
                    <SelectTrigger className="bg-transparent border-none p-0 h-auto focus:ring-0">
                      <SelectValue placeholder="Select Warranty" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="none">No Warranty</SelectItem>
                      <SelectItem value="1 year">1 Year Global Warranty</SelectItem>
                      <SelectItem value="2 year">2 Year Limited Warranty</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

          </div>

          {/* Sidebar */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            
            {/* Publishing */}
            <Card className="bg-card border-border p-6 space-y-6">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Publishing</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Status</label>
                  <Select 
                    value={formData.status}
                    onValueChange={(val) => setFormData({...formData, status: val})}
                  >
                    <SelectTrigger className="bg-background border-border h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Visibility</label>
                  <Select 
                    value={formData.visibility}
                    onValueChange={(val) => setFormData({...formData, visibility: val})}
                  >
                    <SelectTrigger className="bg-background border-border h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border text-popover-foreground">
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="hidden">Hidden</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                 <Button className="w-full bg-blue-600 hover:bg-blue-700 h-11 text-sm transition-all" onClick={handleSubmit} disabled={loading}>
                   {loading ? "Updating..." : "Update Product"}
                 </Button>
              </div>
            </Card>

            {/* Inventory */}
            <Card className="bg-card border-border p-6 space-y-6">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Inventory Management</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">SKU</label>
                  <Input 
                    value={formData.sku}
                    onChange={(e) => setFormData({...formData, sku: e.target.value})}
                    placeholder="E.G. IPH-15-PRO-MAX"
                    className="bg-background border-border h-11 text-sm uppercase"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Initial Stock Qty</label>
                  <Input 
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    placeholder="0"
                    className="bg-background border-border h-11 text-sm"
                  />
                </div>

                <div className="p-4 bg-orange-500/5 border border-orange-500/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertCircle className="w-3 h-3 text-orange-500" />
                    <p className="text-[10px] font-bold text-orange-500 uppercase">Stock Status</p>
                  </div>
                  <Badge className={cn(
                    "text-[10px] font-bold border-none px-0 bg-transparent",
                    Number(formData.stock) > 10 ? "text-emerald-500" : Number(formData.stock) > 0 ? "text-orange-500" : "text-rose-500"
                  )}>
                    {Number(formData.stock) > 10 ? "Sufficient Stock" : Number(formData.stock) > 0 ? "Low Stock Alert" : "Out of Stock"}
                  </Badge>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}

function AlertCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}
