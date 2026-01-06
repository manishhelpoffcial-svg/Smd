"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Briefcase,
  Eye,
  Plus,
  TrendingUp,
  Users
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardOverview() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h1 className="text-4xl font-black tracking-tighter text-gray-900 leading-none mb-2">Workspace Overview</h1>
           <p className="text-gray-500 font-medium">Welcome back! Here's what's happening with your portfolio today.</p>
        </div>
        <Button size="lg" className="rounded-2xl bg-gray-900 hover:bg-black font-bold h-14 px-8 shadow-xl shadow-gray-200 group" asChild>
          <Link href="/admin/dashboard/projects">
            <Plus className="mr-2 h-5 w-5 transition-transform group-hover:rotate-90" /> New Project
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Views" value="12.4k" icon={Eye} description="+12% this week" trend="up" />
        <StatsCard title="Projects" value="24" icon={Briefcase} description="3 projects in draft" trend="neutral" />
        <StatsCard title="Inquiries" value="18" icon={Users} description="5 active leads" trend="up" />
        <StatsCard title="Conversion" value="4.8%" icon={TrendingUp} description="+1.2% growth" trend="up" />
      </div>

      <div className="grid gap-8 md:grid-cols-12 lg:grid-cols-12">
        <Card className="md:col-span-8 rounded-[2rem] border-none shadow-2xl shadow-gray-100/50 overflow-hidden">
          <CardHeader className="p-8 border-b border-gray-50 bg-white/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
               <CardTitle className="text-xl font-black tracking-tight">Recent Activity Feed</CardTitle>
               <Button variant="ghost" size="sm" className="font-bold text-purple-600 hover:text-purple-700 hover:bg-purple-50">View History</Button>
            </div>
          </CardHeader>
          <CardContent className="p-8 bg-white">
            <div className="space-y-8">
               {[
                 { action: "New project", title: "Cyberpunk 2077 Motion Poster", time: "2 hours ago", initial: "C", color: "bg-purple-100 text-purple-600" },
                 { action: "Updated Category", title: "Video Editing", time: "5 hours ago", initial: "V", color: "bg-indigo-100 text-indigo-600" },
                 { action: "Settings update", title: "Footer Social Links", time: "1 day ago", initial: "S", color: "bg-blue-100 text-blue-600" },
                 { action: "New inquiry", title: "Nike Brand Identity", time: "2 days ago", initial: "N", color: "bg-emerald-100 text-emerald-600" }
               ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 group">
                     <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm transition-transform group-hover:scale-110", item.color)}>
                        {item.initial}
                     </div>
                     <div className="flex-1">
                        <p className="text-sm font-bold text-gray-900 group-hover:text-purple-600 transition-colors uppercase tracking-wider text-[10px] mb-1">{item.action}</p>
                        <p className="text-lg font-black tracking-tight text-gray-700 leading-none">{item.title}</p>
                     </div>
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.time}</p>
                  </div>
               ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-4 rounded-[2rem] border-none shadow-2xl shadow-gray-100/50 bg-gray-900 text-white overflow-hidden">
           <CardHeader className="p-8 border-b border-white/5">
              <CardTitle className="text-xl font-black tracking-tight">Quick Actions</CardTitle>
           </CardHeader>
           <CardContent className="p-8 space-y-4">
              <QuickActionLink href="/admin/dashboard/projects" title="Manage Projects" description="View and edit your work" />
              <QuickActionLink href="/admin/dashboard/categories" title="Manage Categories" description="Organize your portfolio" />
              <QuickActionLink href="/admin/dashboard/settings" title="Core Settings" description="Update branding & info" />
              <div className="mt-10 p-6 rounded-[2rem] bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-xl shadow-purple-500/20">
                 <p className="font-black text-xl mb-2">Premium Support</p>
                 <p className="text-sm text-white/70 mb-6 font-medium leading-[1.4]">Need help with a new feature? Our team is active 24/7.</p>
                 <Button className="w-full bg-white text-gray-900 font-bold hover:bg-gray-100 transition-all rounded-xl">Contact us : asaadsiddiqui.com1516@gmail.com</Button>
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({ title, value, icon: Icon, description, trend }: any) {
  return (
    <Card className="rounded-[2rem] border-none shadow-xl shadow-gray-100/30 overflow-hidden relative group">
      <div className="absolute top-0 left-0 w-2 h-full bg-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 p-8">
        <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">{title}</CardTitle>
        <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center transition-colors group-hover:bg-purple-600 group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent className="p-8 pt-0">
        <div className="text-4xl font-black tracking-tighter text-gray-900 leading-none mb-3">{value}</div>
        <p className={cn("text-xs font-bold uppercase tracking-widest", trend === 'up' ? "text-emerald-500" : "text-gray-400")}>{description}</p>
      </CardContent>
    </Card>
  );
}

function QuickActionLink({ href, title, description }: any) {
   return (
      <Link href={href} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group">
         <div>
            <p className="font-bold text-lg leading-none mb-1 group-hover:text-purple-400 transition-colors">{title}</p>
            <p className="text-xs text-gray-500 font-medium">{description}</p>
         </div>
         <Plus className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors group-hover:rotate-45" />
      </Link>
   );
}
