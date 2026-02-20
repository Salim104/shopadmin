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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/shared/ui/table";
import { Badge } from "@/components/shared/ui/badge";
import { RevenueOverview } from "@/components/admin/dashboard/RevenueOverview";
import { ProductPerformance } from "@/components/admin/dashboard/ProductPerformance";
import { cn } from "@/lib/utils";
import Link from 'next/link';
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function DashboardPage() {
  const products = useQuery(api.products.list);
  const orders = useQuery(api.orders.list);
  const users = useQuery(api.users.list);

  if (!products || !orders || !users) {
    return <div className="text-muted-foreground p-8 animate-pulse">Loading dashboard...</div>;
  }

  const totalRevenue = orders.reduce((acc, order) => acc + order.amount, 0);
  const totalSales = orders.length;
  // Mock calculation for percentage changes since we don't have historical data structure yet
  const totalProducts = products.length;

  // Get recent orders (sort by date descending if we had reliable dates, taking first 5 for now)
  const recentOrders = [...orders].reverse().slice(0, 5);

  // Get inventory alerts (stock < 10)
  const inventoryAlerts = products.filter(p => p.stock < 10);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Overview</h1>
        <p className="text-muted-foreground font-medium">Here&apos;s what&apos;s happening with your store today.</p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <HeaderStatsCard 
          title="Total Revenue" 
          value={`$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
          change="+20.1%" 
          icon={Wallet}
          variant="default"
        />
        <HeaderStatsCard 
          title="Total Sales" 
          value={totalSales.toLocaleString()} 
          change="+15%" 
          icon={BadgeDollarSign}
          variant="success"
        />
        <HeaderStatsCard 
          title="Total Orders" 
          value={orders.length.toLocaleString()} 
          change="+5%" 
          icon={ShoppingCart}
          variant="warning"
        />
        <HeaderStatsCard 
          title="Total Products" 
          value={totalProducts.toLocaleString()} 
          change="+2%" 
          icon={Package}
          variant="info"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        <Card className="shadow-sm border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="space-y-1">
              <CardTitle className="text-base font-semibold">Revenue Overview</CardTitle>
              <CardDescription>Last 6 Months performance</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold tracking-tight">${(totalRevenue / 1000).toFixed(1)}k</p>
              <p className="text-xs text-emerald-500 font-medium">+12% from last period</p>
            </div>
          </CardHeader>
          <CardContent>
            <RevenueOverview />
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="space-y-1">
              <CardTitle className="text-base font-semibold">Product Performance</CardTitle>
              <CardDescription>Sales by category (30 Days)</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold tracking-tight">{(totalSales / 1000).toFixed(1)}k</p>
              <p className="text-xs text-emerald-500 font-medium">+8% growth</p>
            </div>
          </CardHeader>
          <CardContent>
            <ProductPerformance />
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Recent Orders & Inventory Alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 shadow-sm border-border bg-card overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between px-6 py-5 border-b border-border">
            <CardTitle className="text-lg font-semibold">Recent Orders</CardTitle>
            <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary/80 font-medium">
              <Link href="/admin/orders">View All Orders</Link>
            </Button>
          </CardHeader>
          <div className="p-0 flex-1">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="w-[100px] text-xs font-semibold text-muted-foreground uppercase pl-6">Order ID</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase">Customer</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase">Amount</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase">Status</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <OrderRow 
                    key={order._id}
                    id={order._id} 
                    customer={order.customer} 
                    amount={`$${order.amount.toFixed(2)}`} 
                    status={order.status} 
                  />
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Inventory Alerts */}
        <Card className="shadow-sm border-border bg-card flex flex-col h-full">
          <CardHeader className="px-6 py-5 border-b border-border">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <CardTitle className="text-lg font-semibold">Inventory Alerts</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 flex-1 overflow-y-auto max-h-[400px]">
            <div className="space-y-4">
              {inventoryAlerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground/70">
                  <Package className="w-12 h-12 mb-3 opacity-20" />
                  <p className="text-sm">Everything is in stock.</p>
                </div>
              ) : (
                inventoryAlerts.map((product) => (
                   <AlertItem 
                      key={product._id} 
                      count={product.sku.substring(0, 2)} 
                      name={product.name} 
                      status={product.stock === 0 ? "Out of stock" : `Only ${product.stock} left`}
                    />
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function HeaderStatsCard({ title, value, change, icon: Icon, variant = "default" }: any) {
  const variants: any = {
    default: "text-blue-500 bg-blue-500/10",
    success: "text-emerald-500 bg-emerald-500/10",
    warning: "text-amber-500 bg-amber-500/10",
    info: "text-purple-500 bg-purple-500/10",
  };

  return (
    <Card className="shadow-sm border-border bg-card hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
          <div className={cn("p-2 rounded-full", variants[variant] || variants.default)}>
            <Icon className="w-4 h-4" />
          </div>
        </div>
        <div className="flex flex-col gap-1 mt-2">
          <div className="text-2xl font-bold tracking-tight text-foreground">{value}</div>
          <div className="flex items-center text-xs text-emerald-500 font-medium">
            {change} <TrendingUp className="w-3 h-3 ml-1" />
            <span className="text-muted-foreground ml-1 font-normal">from last month</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function OrderRow({ id, customer, amount, status }: any) {
  return (
    <TableRow className="group border-border hover:bg-muted/30 transition-colors">
      <TableCell className="pl-6 font-medium text-foreground text-sm">{id}</TableCell>
      <TableCell className="text-muted-foreground text-sm">{customer}</TableCell>
      <TableCell className="font-semibold text-foreground text-sm">{amount}</TableCell>
      <TableCell>
        <Badge 
          variant="secondary"
          className={cn(
            "text-[10px] font-semibold px-2.5 py-0.5 pointer-events-none",
            status === 'SHIPPED' ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : 
            status === 'PENDING' ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : 
            "bg-rose-500/10 text-rose-600 dark:text-rose-400"
          )}
        >
          {status}
        </Badge>
      </TableCell>
      <TableCell className="text-right pr-6">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}

function AlertItem({ count, name, status }: any) {
  const isOutOfStock = status === 'Out of stock';
  
  return (
    <div className="flex items-center gap-4 group p-2 -mx-2 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer">
      <div className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold border shrink-0 transition-colors",
        isOutOfStock 
          ? "bg-rose-500/10 text-rose-500 border-rose-500/20" 
          : "bg-amber-500/10 text-amber-500 border-amber-500/20"
      )}>
        {count}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{name}</p>
        <p className={cn(
          "text-xs font-medium",
          isOutOfStock ? "text-rose-500" : "text-amber-500"
        )}>
          {status}
        </p>
      </div>
      <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
        <MoreVertical className="w-3 h-3 text-muted-foreground" />
      </Button>
    </div>
  );
}
