"use client";

import React from 'react';
import { 
  TrendingUp, 
  ShoppingCart, 
  Package, 
  DollarSign, 
  MoreVertical,
  AlertTriangle,
  BadgeDollarSign,
  Wallet,
  Users
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { RevenueOverview } from "@/components/dashboard/RevenueOverview";
import { ProductPerformance } from "@/components/dashboard/ProductPerformance";
import { cn } from "@/lib/utils";
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-4xl font-bold text-white tracking-tight">Welcome back, Admin</h1>
        <p className="text-zinc-500 font-medium">Monday, 24 May 2024 • Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <HeaderStatsCard 
          title="Total Revenue" 
          value="$45,231.89" 
          change="+20.1%" 
          icon={Wallet}
          color="blue"
        />
        <HeaderStatsCard 
          title="Total Sales" 
          value="12,450" 
          change="+15%" 
          icon={BadgeDollarSign}
          color="green"
        />
        <HeaderStatsCard 
          title="Total Orders" 
          value="1,234" 
          change="+5%" 
          icon={ShoppingCart}
          color="amber"
        />
        <HeaderStatsCard 
          title="Total Products" 
          value="567" 
          change="+2%" 
          icon={Package}
          color="purple"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        <Card className="bg-[#0d121f] border-white/5 p-6 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xl font-bold text-white">Revenue Overview</h3>
              <p className="text-sm text-zinc-500">Last 6 Months performance</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">$45k</p>
              <p className="text-xs text-emerald-500 font-medium">+12% from last period</p>
            </div>
          </div>
          <RevenueOverview />
        </Card>

        <Card className="bg-[#0d121f] border-white/5 p-6 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xl font-bold text-white">Product Performance</h3>
              <p className="text-sm text-zinc-500">Sales by category (30 Days)</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">8.2k</p>
              <p className="text-xs text-emerald-500 font-medium">+8% growth</p>
            </div>
          </div>
          <ProductPerformance />
        </Card>
      </div>

      {/* Bottom Row: Recent Orders & Inventory Alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 bg-[#0d121f] border-white/5 shadow-2xl shadow-black/50 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between px-8 py-6">
            <h3 className="text-xl font-bold text-white">Recent Orders</h3>
            <Link href="/orders" className="text-blue-500 hover:text-blue-400 text-sm font-bold tracking-tight">View All Orders</Link>
          </CardHeader>
          <div className="px-4 pb-4">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-[10px] uppercase font-bold text-zinc-500 px-4">Order ID</TableHead>
                  <TableHead className="text-[10px] uppercase font-bold text-zinc-500 px-4">Customer</TableHead>
                  <TableHead className="text-[10px] uppercase font-bold text-zinc-500 px-4">Amount</TableHead>
                  <TableHead className="text-[10px] uppercase font-bold text-zinc-500 px-4">Status</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <OrderRow id="#ORD-2841" customer="Alex Thompson" amount="$249.00" status="SHIPPED" />
                <OrderRow id="#ORD-2840" customer="Maria Garcia" amount="$1,120.50" status="PENDING" />
                <OrderRow id="#ORD-2839" customer="James Wilson" amount="$89.99" status="SHIPPED" />
                <OrderRow id="#ORD-2838" customer="Sarah Johnson" amount="$450.00" status="CANCELLED" />
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Inventory Alerts */}
        <Card className="bg-[#0d121f] border-white/5 shadow-2xl shadow-black/50 p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-8">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h3 className="text-xl font-bold text-white">Inventory Alerts</h3>
          </div>
          <div className="space-y-6 flex-1">
            <AlertItem count="X3" name="Wireless Headphones" status="Out of stock" />
            <AlertItem count="K1" name="Mechanical Keyboard" status="Only 4 left" />
            <AlertItem count="M2" name="Ergonomic Mouse" status="Only 2 left" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function HeaderStatsCard({ title, value, change, icon: Icon, color }: any) {
  const colorMap: any = {
    blue: "bg-blue-600/20 text-blue-500",
    green: "bg-emerald-600/20 text-emerald-500",
    amber: "bg-amber-600/20 text-amber-500",
    purple: "bg-purple-600/20 text-purple-500",
  };

  return (
    <Card className="bg-[#0d121f] border-white/5 p-6 shadow-xl shadow-black/20 group hover:border-blue-500/30 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-2.5 rounded-lg", colorMap[color])}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs">
          {change} <TrendingUp className="w-3 h-3" />
        </div>
      </div>
      <div>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
        <p className="text-3xl font-extrabold text-white tracking-tight">{value}</p>
      </div>
    </Card>
  );
}

function OrderRow({ id, customer, amount, status }: any) {
  return (
    <TableRow className="border-white/5 hover:bg-white/[0.03] transition-colors group">
      <TableCell className="px-4 py-4 font-bold text-white group-hover:text-blue-400 transition-colors uppercase text-sm tracking-tight">{id}</TableCell>
      <TableCell className="px-4 py-4 text-zinc-400 font-medium text-sm">{customer}</TableCell>
      <TableCell className="px-4 py-4 text-white font-extrabold text-sm">{amount}</TableCell>
      <TableCell className="px-4 py-4">
        <Badge 
          className={cn(
            "text-[10px] font-bold px-2 py-0.5 border-none",
            status === 'SHIPPED' ? "bg-emerald-500/10 text-emerald-500" : 
            status === 'PENDING' ? "bg-amber-500/10 text-amber-500" : 
            "bg-rose-500/10 text-rose-500"
          )}
        >
          {status}
        </Badge>
      </TableCell>
      <TableCell className="px-4 py-4 text-right">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-600 group-hover:text-white"><MoreVertical className="w-4 h-4" /></Button>
      </TableCell>
    </TableRow>
  );
}

function AlertItem({ count, name, status }: any) {
  return (
    <div className="flex items-center gap-4 group cursor-pointer">
      <div className="w-12 h-12 bg-zinc-800/50 rounded-lg flex items-center justify-center text-sm font-bold text-zinc-400 border border-white/5 group-hover:border-blue-500/50 group-hover:text-white transition-all">
        {count}
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{name}</p>
        <p className={cn(
          "text-xs font-medium",
          status === 'Out of stock' ? "text-rose-500" : "text-amber-500"
        )}>
          {status}
        </p>
      </div>
    </div>
  );
}
