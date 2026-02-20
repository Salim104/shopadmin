"use client";

import React from 'react';
import { 
  Users as UsersIcon,
  Search,
  Filter,
  Plus,
  MoreVertical,
  Mail,
  Shield,
  UserCheck,
  UserX
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/shared/ui/table";
import { Input } from "@/components/shared/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar";
import { Badge } from "@/components/shared/ui/badge";
import { cn } from "@/lib/utils";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/shared/ui/dropdown-menu";

export default function UsersPage() {
  const users = useQuery(api.users.list);
  const deleteUser = useMutation(api.users.remove);

  if (!users) {
    return <div className="text-foreground">Loading users...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">User Management</h1>
          <p className="text-muted-foreground font-medium">Manage your store administrators and customers.</p>
        </div>
        <Link href="/admin/users/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
            <Plus className="w-4 h-4 mr-2" />
            Add New User
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
          <Input 
             placeholder="Search by name, email, or role..." 
             className="h-11 pl-12 bg-card border-border text-foreground focus-visible:ring-blue-500/30 w-full"
          />
        </div>
        <Button variant="outline" className="h-11 border-border bg-card text-muted-foreground hover:text-foreground transition-all">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>

      <Card className="bg-card border-border shadow-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent px-6">
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-6 px-8 tracking-wider">User</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-6 px-6 tracking-wider">Role</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-6 px-6 tracking-wider">Status</TableHead>
              <TableHead className="text-[11px] uppercase font-bold text-muted-foreground py-6 px-6 tracking-wider">Joined Date</TableHead>
              <TableHead className="w-[80px] py-6 px-8"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user._id} className="border-border hover:bg-accent/50 transition-all group">
                <TableCell className="py-5 px-8">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-10 h-10 border-2 border-border group-hover:border-blue-500/30 transition-all">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                      <AvatarFallback className="bg-muted text-muted-foreground text-xs">{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">                      <p className="text-sm font-bold text-foreground group-hover:text-blue-400 transition-colors">{user.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1.5"><Mail className="w-3 h-3" /> {user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-6">
                  <div className="flex items-center gap-2">
                    <Shield className={cn(
                      "w-4 h-4",
                      user.role === 'Super Admin' ? "text-blue-500" : "text-muted-foreground"
                    )} />
                    <span className="text-sm font-semibold text-foreground/80">{user.role}</span>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-6">
                  <Badge className={cn(
                    "text-[10px] font-bold px-2.5 py-0.5 border-none",
                    user.status === 'active' ? "bg-emerald-500/10 text-emerald-500" : "bg-muted text-muted-foreground"
                  )}>
                    {user.status.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell className="py-5 px-6 text-sm font-medium text-muted-foreground">
                  {user._creationTime ? new Date(user._creationTime).toLocaleDateString() : 'N/A'}
                </TableCell>
                <TableCell className="py-5 px-8 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-accent">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                      <Link href={`/admin/users/${user._id}`}>
                        <DropdownMenuItem className="focus:bg-blue-600/10 focus:text-blue-400 cursor-pointer text-xs font-bold uppercase tracking-wider">
                          Edit User
                        </DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem 
                        className="text-rose-500 focus:bg-rose-500/10 focus:text-rose-400 cursor-pointer text-xs font-bold uppercase tracking-wider"
                        onClick={() => deleteUser({ id: user._id })}
                      >
                        Delete User
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between px-8 py-6 border-t border-border">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Showing 1-5 of 24 users</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 border-border bg-card text-xs text-muted-foreground hover:text-foreground" disabled>Previous</Button>
            <Button variant="outline" size="sm" className="h-8 border-border bg-card text-xs text-foreground">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
