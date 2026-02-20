"use client";

import React from 'react';
import { 
  Ticket,
  Plus,
  MoreVertical,
  Search,
  Calendar,
  Zap,
  Tag
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/shared/ui/table";
import { Input } from "@/components/shared/ui/input";
import { Badge } from "@/components/shared/ui/badge";
import { cn } from "@/lib/utils";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from 'next/link';

export default function CouponsPage() {
  const coupons = useQuery(api.coupons.list);

  if (!coupons) {
    return <div className="text-foreground p-6">Loading coupons...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Coupon Management</h1>
          <p className="text-muted-foreground font-medium">Create and manage discount codes for your customers.</p>
        </div>
        <Link href="/admin/coupons/new">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 px-6 font-bold h-12">
            <Plus className="w-5 h-5 mr-2" />
            Create Coupon
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="relative col-span-2 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
             placeholder="Search coupon codes..." 
             className="h-12 pl-12 bg-card border-border text-foreground focus-visible:ring-primary/30 font-medium"
          />
        </div>
        <Button variant="outline" className="h-12 border-border bg-card text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
          Status: Active
        </Button>
        <Button variant="outline" className="h-12 border-border bg-card text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
          Sort: Newest
        </Button>
      </div>

      <Card className="bg-card border-border shadow-2xl shadow-black/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-7 px-8 tracking-wider">Coupon Code</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-7 px-6 tracking-wider">Discount</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-7 px-6 tracking-wider text-center">Usage Count</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-7 px-6 tracking-wider">Expiry Date</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-7 px-6 tracking-wider">Status</TableHead>
              <TableHead className="w-[80px] py-7 px-8"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coupons.map((coupon) => (
              <TableRow key={coupon._id} className="border-border hover:bg-muted/50 transition-all group">
                <TableCell className="py-6 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Tag className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-foreground group-hover:text-primary transition-colors uppercase tracking-widest">{coupon.code}</p>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter mt-0.5">ID: {coupon._id.slice(-8)}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-6 px-6">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-extrabold text-foreground">{coupon.discount} OFF</span>
                  </div>
                </TableCell>
                <TableCell className="py-6 px-6 text-center">
                  <span className="text-sm font-bold text-muted-foreground group-hover:text-foreground transition-colors">45 / 100</span>
                </TableCell>
                <TableCell className="py-6 px-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="text-xs font-bold uppercase tracking-tight">{coupon.expiry}</span>
                  </div>
                </TableCell>
                <TableCell className="py-6 px-6">
                  <Badge className={cn(
                    "text-[10px] font-black px-2.5 py-0.5 border-none",
                    coupon.status === 'active' ? "bg-emerald-500/10 text-emerald-500" : "bg-muted text-muted-foreground"
                  )}>
                    {coupon.status.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell className="py-6 px-8 text-right">
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
