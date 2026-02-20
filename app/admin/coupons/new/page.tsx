"use client";

import React from 'react';
import { 
  Ticket,
  ArrowLeft,
  Save,
  Tag,
  Calendar,
  Zap,
  Percent,
  Hash
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useRouter } from 'next/navigation';
import { useAdminStore } from "@/lib/store";

export default function NewCouponPage() {
  const router = useRouter();
  const { addCoupon } = useAdminStore();
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    code: '',
    discount: '',
    expiry: '',
  });

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    addCoupon({
      id: Math.random().toString(36).substr(2, 9),
      code: formData.code.toUpperCase(),
      discount: formData.discount + '%',
      expiry: formData.expiry,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    });
    setLoading(false);
    router.push('/admin/coupons');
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
            <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Create Coupon</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Set up a new discount promotion for your customers.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-border bg-card text-muted-foreground font-black uppercase tracking-widest text-[10px] px-8 hover:bg-destructive/10 hover:text-destructive transition-all" onClick={() => router.back()}>
            Discard
          </Button>
          <Button 
            className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-[10px] px-10 shadow-lg shadow-primary/20"
            onClick={handleSubmit}
            disabled={loading || !formData.code || !formData.discount}
          >
            {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Coupon</>}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="bg-card border-border p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 blur-3xl -ml-16 -mt-16" />
          <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-10 flex items-center gap-3">
            <Hash className="w-5 h-5 text-primary" /> Coupon Configuration
          </h3>
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Coupon Code</label>
              <div className="relative group">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder="e.g. SUMMER25" 
                  className="h-14 pl-12 bg-muted/50 border-input text-lg font-black text-foreground focus-visible:ring-primary/30 uppercase tracking-widest"
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Discount Value</label>
              <div className="relative group">
                <Percent className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-emerald-500 transition-colors" />
                <Input 
                  type="number" 
                  placeholder="25" 
                  className="h-14 pl-12 bg-muted/50 border-input text-lg font-black text-foreground focus-visible:ring-primary/30"
                  value={formData.discount}
                  onChange={(e) => setFormData({...formData, discount: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Expiry Date</label>
              <div className="relative group">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-amber-500 transition-colors" />
                <Input 
                  type="date" 
                  className="h-14 pl-12 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30"
                  value={formData.expiry}
                  onChange={(e) => setFormData({...formData, expiry: e.target.value})}
                />
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-8">
          <Card className="bg-card border-border p-10 shadow-2xl">
            <h3 className="text-sm font-black text-foreground uppercase tracking-widest mb-8 flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-500" /> Restrictions
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Minimum Order Value ($)</label>
                <Input type="number" placeholder="0.00" className="h-14 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Usage Limit per User</label>
                <Input type="number" placeholder="1" className="h-14 bg-muted/50 border-input text-sm font-bold text-foreground focus-visible:ring-primary/30" />
              </div>
            </div>
          </Card>
          
          <div className="p-8 bg-primary/5 rounded-3xl border border-primary/10 flex items-start gap-4">
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary shrink-0">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-primary uppercase tracking-widest mb-1">Coupon Preview</p>
              <p className="text-sm text-muted-foreground font-medium">This coupon will give <span className="text-foreground font-bold">{formData.discount || '0'}% OFF</span> to customers on orders above <span className="text-foreground font-bold">$0.00</span>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
