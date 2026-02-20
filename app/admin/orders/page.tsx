"use client";

import React from 'react';
import { 
  ShoppingCart,
  Search,
  Download,
  Plus,
  MoreVertical,
  Calendar,
} from 'lucide-react';
import { Card } from "@/components/shared/ui/card";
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
    return <div className="text-muted-foreground p-8 animate-pulse text-sm">Loading orders...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Orders</h1>
          <p className="text-muted-foreground font-medium">Manage and fulfill customer orders from all channels.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border bg-card text-muted-foreground hover:text-foreground">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
            <Plus className="w-4 h-4 mr-2" />
            Create New Order
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
             placeholder="Search orders..." 
             className="pl-10 bg-card border-border focus-visible:ring-primary/20"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border bg-card text-muted-foreground hover:text-foreground">
            Payment Status
          </Button>
          <Button variant="outline" className="border-border bg-card text-muted-foreground hover:text-foreground">
            Last 30 Days
          </Button>
        </div>
      </div>

      <Card className="shadow-sm border-border bg-card overflow-hidden">
        <div className="border-b border-border">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="w-[120px] pl-6 h-12 text-xs font-semibold text-muted-foreground uppercase">Order ID</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase">Date</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase">Customer</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase text-right">Total Amount</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase text-center">Payment</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase text-center">Fulfillment</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id} className="border-border hover:bg-muted/30 transition-colors group">
                  <TableCell className="py-4 pl-6 font-mono text-xs font-medium text-muted-foreground">
                    #{order._id.slice(-8)}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-sm font-medium text-foreground">{order.date}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 font-medium text-sm text-foreground">
                    {order.customer}
                  </TableCell>
                  <TableCell className="py-4 text-right font-semibold text-foreground text-sm">
                    ${order.amount.toFixed(2)}
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <div className="flex justify-center">
                      <Badge variant="outline" className={cn(
                        "font-semibold text-[10px] px-2.5 py-0.5 border-0",
                        order.status !== 'CANCELLED' ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                      )}>
                        {order.status !== 'CANCELLED' ? 'PAID' : 'REFUNDED'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <div className="flex justify-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className={cn(
                            "h-7 text-[10px] font-bold px-3 border-0 rounded-full uppercase transition-all hover:scale-105",
                            order.status === 'SHIPPED' ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20" : 
                            order.status === 'PENDING' ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20" :
                            "bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20"
                          )}>
                            {order.status}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover border-border">
                          <DropdownMenuItem 
                            className="text-amber-600 dark:text-amber-400 focus:bg-amber-500/10 cursor-pointer text-xs font-semibold"
                            onClick={() => updateOrder({ id: order._id, status: 'PENDING' })}
                          >
                            Pending
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-blue-600 dark:text-blue-400 focus:bg-blue-500/10 cursor-pointer text-xs font-semibold"
                            onClick={() => updateOrder({ id: order._id, status: 'SHIPPED' })}
                          >
                            Shipped
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-rose-600 dark:text-rose-400 focus:bg-rose-500/10 cursor-pointer text-xs font-semibold"
                            onClick={() => updateOrder({ id: order._id, status: 'CANCELLED' })}
                          >
                            Cancelled
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 pr-6 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="px-6 py-4 border-t border-border flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">Showing 1 to 5 of 248 orders</span>
          <div className="flex gap-2">
            {[1, 2, 3, '...', 48].map((page, i) => (
              <Button 
                key={i}
                variant="outline"
                size="sm"
                className={cn(
                  "h-8 w-8 p-0 border-border text-xs",
                  page === 1 ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground hover:text-foreground"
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
