"use client";

import React from 'react';
import { 
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
} from 'lucide-react';
import { Card } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/shared/ui/table";
import { Input } from "@/components/shared/ui/input";
import { Badge } from "@/components/shared/ui/badge";
import { cn } from "@/lib/utils";
import Link from 'next/link';
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from 'next/navigation';

export default function ProductsPage() {
  const router = useRouter();
  const products = useQuery(api.products.list);
  const deleteProduct = useMutation(api.products.remove);

  const handleDelete = async (id: any) => {
    if (confirm('Are you sure you want to delete this product?')) {
      await deleteProduct({ id });
    }
  };

  if (!products) {
    return <div className="text-muted-foreground p-8 animate-pulse text-sm">Loading products...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Products</h1>
          <p className="text-muted-foreground font-medium">Manage your inventory and product catalogs.</p>
        </div>
        <Link href="/admin/products/new">
          <Button className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
            <Plus className="w-4 h-4 mr-2" />
            Add New Product
          </Button>
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
             placeholder="Search products..." 
             className="pl-10 bg-card border-border focus-visible:ring-primary/20"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border bg-card text-muted-foreground hover:text-foreground">
            Category: All
          </Button>
          <Button variant="outline" className="border-border bg-card text-muted-foreground hover:text-foreground">
            Stock: All
          </Button>
        </div>
      </div>

      <Card className="shadow-sm border-border bg-card overflow-hidden">
        <div className="border-b border-border">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="w-[400px] pl-6 h-12 text-xs font-semibold text-muted-foreground uppercase">Product</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase">Category</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase">Price</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase">Inventory</TableHead>
                <TableHead className="h-12 text-xs font-semibold text-muted-foreground uppercase">Status</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product._id} className="border-border hover:bg-muted/30 transition-colors group">
                  <TableCell className="py-4 pl-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-muted/30 rounded-lg border border-border overflow-hidden flex items-center justify-center shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                        <p className="text-xs text-muted-foreground font-mono mt-0.5">SKU-{product._id.slice(-6).toUpperCase()}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge variant="secondary" className="font-medium text-xs bg-muted text-muted-foreground hover:bg-muted">
                      {product.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-sm font-semibold text-foreground">
                    ${product.price.toFixed(2)}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 max-w-[80px] h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className={cn(
                          "h-full rounded-full",
                          product.stock > 20 ? "bg-emerald-500" : product.stock > 0 ? "bg-amber-500" : "bg-rose-500"
                        )} style={{ width: `${Math.min(product.stock, 100)}%` }} />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground w-8">{product.stock}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge variant="outline" className={cn(
                      "font-semibold text-[10px] px-2 py-0.5 border-0",
                      product.stock > 0 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                    )}>
                      {product.stock > 0 ? 'ACTIVE' : 'OUT OF STOCK'}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 pr-6 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/5"
                        onClick={() => router.push(`/admin/products/${product._id}`)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(product._id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
