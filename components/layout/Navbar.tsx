"use client";

import React from 'react';
import { Bell, Settings, Search, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Navbar() {
  return (
    <header className="h-20 bg-[#070b14] border-b border-white/5 sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <Button variant="ghost" size="icon" className="md:hidden text-zinc-400">
          <Menu className="w-5 h-5" />
        </Button>
        <div className="relative w-full max-w-xl hidden md:block group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          <Input 
            placeholder="Search orders, customers, or products..." 
            className="h-11 pl-12 bg-[#121926] border-white/5 text-zinc-300 focus-visible:ring-blue-500/30 focus-visible:border-blue-500/50 w-full transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 border-r border-white/10 pr-4 mr-2">
          <Button variant="ghost" size="icon" className="relative text-zinc-400 hover:text-white hover:bg-transparent">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#070b14]" />
          </Button>
          <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-transparent">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white leading-tight">Admin User</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-tight">Super Admin</p>
          </div>
          <Avatar className="w-11 h-11 border-2 border-white/10 ring-2 ring-blue-500/20">
            <AvatarImage src="https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff" />
            <AvatarFallback>AU</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
