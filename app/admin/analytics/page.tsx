"use client";

import React from 'react';
import { 
  BarChart3,
  TrendingUp,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Download,
  Share2,
  PieChart,
  Globe,
  Monitor,
  Smartphone
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { cn } from "@/lib/utils";
import { Button } from "@/components/shared/ui/button";
import { RevenueOverview } from "@/components/admin/dashboard/RevenueOverview";
import { ProductPerformance } from "@/components/admin/dashboard/ProductPerformance";
import { 
  Line, 
  LineChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Pie, 
  PieChart as RechartsPieChart, 
  Cell,
  Bar,
  BarChart
} from "recharts";
import { Badge } from "@/components/shared/ui/badge";

const pieData = [
  { name: 'Electronics', value: 45, color: '#3b82f6' },
  { name: 'Fashion', value: 30, color: '#10b981' },
  { name: 'Home & Living', value: 15, color: '#f59e0b' },
  { name: 'Other', value: 10, color: '#6366f1' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-10">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Advanced Analytics</h1>
          <p className="text-zinc-500 font-medium">Real-time insights into your store&apos;s performance.</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-[#0d121f] border border-white/5 text-zinc-400 py-2.5 px-4 font-bold flex gap-2 cursor-pointer hover:bg-white/5 transition-colors">
            <Calendar className="w-4 h-4" /> Last 30 Days <ChevronDown className="w-4 h-4" />
          </Badge>
          <Button variant="outline" className="border-white/5 bg-[#0d121f] text-zinc-400 font-bold uppercase tracking-tighter text-[10px] h-12">
            <Download className="w-4 h-4 mr-2" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Analytics Summary Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Revenue', value: '$128,430.00', change: '+12.5%', trend: 'up', color: 'text-blue-500' },
          { label: 'Conversion Rate', value: '3.42%', change: '-0.8%', trend: 'down', color: 'text-rose-500' },
          { label: 'Avg. Order Value', value: '$84.50', change: '+5.2%', trend: 'up', color: 'text-emerald-500' },
          { label: 'Active Sessions', value: '1,520', change: '+8.1%', trend: 'up', color: 'text-blue-500' },
        ].map((stat, i) => (
          <Card key={i} className="bg-[#0d121f] border-white/5 p-6 shadow-2xl shadow-black/30 group hover:border-blue-500/20 transition-all">
            <p className="text-[10px] uppercase font-black text-zinc-500 tracking-widest mb-3">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-black text-white tracking-tight">{stat.value}</h3>
              <span className={`text-[10px] font-black ${stat.color} mb-1`}>{stat.change}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sales Performance Graph */}
        <Card className="lg:col-span-2 bg-[#0d121f] border-white/5 p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 h-full flex flex-col justify-between opacity-5">
            <TrendingUp className="w-64 h-64 -mr-20 -mt-20 text-blue-500" />
          </div>
          <div className="flex items-center justify-between mb-8 relative z-10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight">Sales Performance</h3>
              <p className="text-xs text-zinc-500 font-bold tracking-widest mt-1">Daily revenue and volume trends</p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[10px] font-black text-white uppercase tracking-tight">Revenue</span>
              </div>
            </div>
          </div>
          <RevenueOverview />
        </Card>

        {/* Sales by Category */}
        <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
          <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">By Category</h3>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d121f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Total</p>
              <p className="text-2xl font-black text-white">$128k</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <div className="flex-1 min-w-0">                  <p className="text-[10px] font-black text-white uppercase tracking-tight truncate">{item.name}</p>
                  <p className="text-[10px] font-bold text-zinc-500">{item.value}%</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Device Distribution */}
        <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-white uppercase tracking-tight">Global Reach</h3>
            <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest cursor-pointer hover:underline">View Heatmap</p>
          </div>
          <div className="aspect-[21/9] bg-white/5 rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center p-8 group">
            <Globe className="w-32 h-32 text-blue-600/20 absolute -right-8 -bottom-8 group-hover:scale-125 transition-transform duration-1000" />
            <div className="grid grid-cols-3 gap-8 w-full relative z-10">
              <div className="text-center">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mx-auto mb-3 border border-white/5">
                  <Monitor className="w-5 h-5 text-blue-500" />
                </div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Desktop</p>
                <p className="text-xl font-black text-white">65%</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mx-auto mb-3 border border-white/5">
                  <Smartphone className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Mobile</p>
                <p className="text-xl font-black text-white">28%</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mx-auto mb-3 border border-white/5">
                  <Monitor className="w-5 h-5 text-amber-500" />
                </div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Tablet</p>
                <p className="text-xl font-black text-white">7%</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Top Regions */}
        <Card className="bg-[#0d121f] border-white/5 p-8 shadow-2xl">
          <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">Top Regions</h3>
          <div className="space-y-6">
            {[
              { region: 'North America', sales: '64%', change: '+12%', color: 'w-[64%]' },
              { region: 'Europe', sales: '24%', change: '+5%', color: 'w-[24%]' },
              { region: 'Asia Pacific', sales: '12%', change: '+18%', color: 'w-[12%]' },
            ].map((r, i) => (
              <div key={i} className="space-y-2">                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">                  <span className="text-white">{r.region}</span>                  <span className="text-zinc-500">{r.sales} Sales <span className="text-emerald-500 ml-2">{r.change}</span></span>                </div>                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">                  <div className={cn("h-full bg-blue-600 rounded-full", r.color)} />                </div>              </div>            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
