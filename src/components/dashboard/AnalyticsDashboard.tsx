
"use client";

import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, AreaChart, Area
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  TrendingUp, 
  Users, 
  Package, 
  ArrowUpRight, 
  ArrowDownRight,
  Zap,
  Globe,
  Database
} from "lucide-react";

const REVENUE_DATA = [
  { name: '00:00', value: 400 },
  { name: '04:00', value: 300 },
  { name: '08:00', value: 600 },
  { name: '12:00', value: 800 },
  { name: '16:00', value: 500 },
  { name: '20:00', value: 900 },
  { name: '23:59', value: 1100 },
];

const INVENTORY_DATA = [
  { name: 'Neural Core', stock: 12, sales: 45 },
  { name: 'Quantum Link', stock: 8, sales: 32 },
  { name: 'Holo Display', stock: 15, sales: 28 },
  { name: 'Edge Gateway', stock: 42, sales: 88 },
  { name: 'Cyber Sentinel', stock: 5, sales: 12 },
];

export function AnalyticsDashboard() {
  return (
    <div className="space-y-8">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Revenue", value: "$4.2M", change: "+12.5%", icon: TrendingUp, color: "text-primary" },
          { label: "Active Nodes", value: "1,248", change: "+4.2%", icon: Activity, color: "text-secondary" },
          { label: "Total Sales", value: "8.4k", change: "+18.3%", icon: Package, color: "text-accent" },
          { label: "Identity Verified", value: "99.8%", change: "+0.1%", icon: ShieldCheck, color: "text-emerald-400" },
        ].map((metric, i) => (
          <Card key={i} className="glass-morphism border-white/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-white/5 ${metric.color}`}>
                  <metric.icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center text-xs font-bold ${metric.change.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {metric.change}
                  {metric.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3 ml-1" /> : <ArrowDownRight className="w-3 h-3 ml-1" />}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">{metric.label}</span>
                <h3 className="text-3xl font-code font-bold text-white">{metric.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main chart */}
        <Card className="lg:col-span-2 glass-morphism border-white/5 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-white font-headline text-lg">Revenue Throughput</CardTitle>
              <p className="text-xs text-muted-foreground">Real-time financial orchestration metrics</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="text-xs glass">Real-time</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[350px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Side panels */}
        <div className="space-y-6">
          <Card className="glass-morphism border-white/5">
            <CardHeader>
              <CardTitle className="text-white font-headline text-sm">System Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Core API", status: "Operational", color: "bg-emerald-500", icon: Zap },
                { label: "Global Edge", status: "Optimized", color: "bg-emerald-500", icon: Globe },
                { label: "Data Pipeline", status: "Nominal", color: "bg-emerald-500", icon: Database },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{item.status}</span>
                    <div className={`w-2 h-2 rounded-full ${item.color} shadow-[0_0_8px_rgba(16,185,129,0.5)]`}></div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="glass-morphism border-white/5">
            <CardHeader>
              <CardTitle className="text-white font-headline text-sm">Real-time Sales Log</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { user: "Global Labs Inc", amount: "+$12,999", time: "2m ago" },
                { user: "Apex Robotics", amount: "+$5,800", time: "14m ago" },
                { user: "Eon Connect", amount: "+$899", time: "28m ago" },
              ].map((sale, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                      {sale.user.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold">{sale.user}</p>
                      <p className="text-[10px] text-muted-foreground">{sale.time}</p>
                    </div>
                  </div>
                  <span className="text-xs font-code text-accent font-bold">{sale.amount}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { ShieldCheck } from "lucide-react";
