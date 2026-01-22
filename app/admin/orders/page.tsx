"use client";

import React from 'react';
import { 
  ShoppingCart,
  Search,
  Filter,
  Download,
  Plus,
  MoreVertical,
  Calendar,
  CreditCard,
  Truck
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/shared/ui/table";
import { Input } from "@/components/shared/ui/input";
import { Badge } from "@/components/shared/ui/badge";
import { cn } from "@/lib/utils";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/shared/ui/dropdown-menu";

export default function OrdersPage() {
  const orders = useQuery(api.orders.list);
  const updateOrder = useMutation(api.orders.updateStatus);

  if (!orders) {
    return <div className="text-white">Loading orders...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">Orders</h1>
          <p className="text-zinc-500 font-medium">Manage and fulfill customer orders from all channels.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/5 bg-[#0d121f] text-zinc-400 hover:text-white">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Create New Order
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative col-span-2 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500" />
          <Input 
             placeholder="Search orders..." 
             className="h-11 pl-12 bg-[#0d121f] border-white/5 text-zinc-300 focus-visible:ring-blue-500/30"
          />
        </div>
        <Button variant="outline" className="h-11 border-white/5 bg-[#0d121f] text-zinc-400">
          Payment Status
        </Button>
        <Button variant="outline" className="h-11 border-white/5 bg-[#0d121f] text-zinc-400">
          Last 30 Days
        </Button>
      </div>

      <Card className="bg-[#0d121f] border-white/5 shadow-2xl shadow-black/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent px-6">
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-8 tracking-wider">Order ID</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Date</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Customer</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider text-right">Total Amount</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Payment</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-zinc-500 py-6 px-6 tracking-wider">Fulfillment</TableHead>
              <TableHead className="w-[80px] py-6 px-8"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order._id} className="border-white/5 hover:bg-white/[0.02] transition-all group">
                <TableCell className="py-5 px-8 font-bold text-blue-500 uppercase tracking-tight text-sm">
                  #{order._id.slice(-8)}
                </TableCell>
                <TableCell className="py-5 px-6">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="text-sm font-medium">{order.date}</span>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-6 font-bold text-white text-sm">
                  {order.customer}
                </TableCell>
                <TableCell className="py-5 px-6 text-right font-extrabold text-white text-sm">
                  ${order.amount.toFixed(2)}
                </TableCell>
                <TableCell className="py-5 px-6">
                  <Badge className={cn(
                    "text-[10px] font-bold px-2 py-0.5 border-none",
                    order.status !== 'CANCELLED' ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                  )}>
                    {order.status !== 'CANCELLED' ? 'PAID' : 'REFUNDED'}
                  </Badge>
                </TableCell>
                <TableCell className="py-5 px-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className={cn(
                        "h-8 text-[10px] font-bold px-4 py-1.5 border-none rounded-full uppercase tracking-wider hover:scale-105 transition-all",
                        order.status === 'SHIPPED' ? "bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 hover:text-blue-300" : 
                        order.status === 'PENDING' ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 hover:text-amber-400" :
                        "bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 hover:text-rose-400"
                      )}>
                        {order.status}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-[#0d121f] border-white/10 text-white">
                      <DropdownMenuItem 
                        className="text-amber-500 focus:bg-amber-500/10 focus:text-amber-400 cursor-pointer text-xs font-bold uppercase tracking-wider"
                        onClick={() => updateOrder({ id: order._id, status: 'PENDING' })}
                      >
                        Pending
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="text-blue-500 focus:bg-blue-600/10 focus:text-blue-400 cursor-pointer text-xs font-bold uppercase tracking-wider"
                        onClick={() => updateOrder({ id: order._id, status: 'SHIPPED' })}
                      >
                        Shipped
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="text-rose-500 focus:bg-rose-500/10 focus:text-rose-400 cursor-pointer text-xs font-bold uppercase tracking-wider"
                        onClick={() => updateOrder({ id: order._id, status: 'CANCELLED' })}
                      >
                        Cancelled
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
                <TableCell className="py-5 px-8 text-right">
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-zinc-600 hover:text-white">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="px-8 py-6 border-t border-white/5 flex items-center justify-between font-bold text-[11px] text-zinc-500 uppercase tracking-widest">
          <span>Showing 1 to 5 of 248 orders</span>
          <div className="flex gap-2">
            {[1, 2, 3, '...', 48].map((page, i) => (
              <Button 
                key={i}
                variant="outline"
                size="sm"
                className={cn(
                  "h-8 w-8 p-0 border-white/5",
                  page === 1 ? "bg-blue-600 text-white" : "bg-white/5 text-zinc-400"
                )}
              >
                {page}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
