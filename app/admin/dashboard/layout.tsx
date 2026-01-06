"use client";

import { Button } from "@/components/ui/button";
import { useSettings } from "@/hooks/useSettings";
import { cn } from "@/lib/utils";
import {
    Briefcase,
    FolderTree,
    LayoutDashboard,
    LogOut,
    PanelLeftClose,
    PanelLeftOpen,
    Settings
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const sidebarLinks = [
  { name: 'Overview', href: '/admin/dashboard', icon: <LayoutDashboard size={18} /> },
  { name: 'Categories', href: '/admin/dashboard/categories', icon: <FolderTree size={18} /> },
  { name: 'Projects', href: '/admin/dashboard/projects', icon: <Briefcase size={18} /> },
  { name: 'Settings', href: '/admin/dashboard/settings', icon: <Settings size={18} /> },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { settings } = useSettings();

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin');
    } catch (e) { console.error(e); }
  };

  return (
    <div className="flex min-h-screen bg-[#f8f9fc] selection:bg-purple-600 selection:text-white">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-gray-900 text-white transition-all duration-500 ease-in-out shadow-2xl",
          isSidebarOpen ? "w-72" : "w-20"
        )}
      >
        <div className="flex h-24 items-center px-6 mb-4">
          <Link href="/" className={cn("flex items-center gap-3 font-black tracking-tighter transition-all duration-300", !isSidebarOpen && "scale-0 opacity-0 w-0")}>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white text-lg font-black shadow-lg shadow-purple-500/20">
               {settings.siteName.charAt(0) || 'G'}
            </div>
            <div className="flex flex-col">
              <span className="text-xl leading-none">CMS</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Dashboard</span>
            </div>
          </Link>
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn(
              "text-gray-400 hover:text-white hover:bg-white/10 transition-all rounded-xl",
              isSidebarOpen ? "ml-auto" : "mx-auto"
            )} 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
          </Button>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          <p className={cn("text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 px-4 mb-4", !isSidebarOpen && "opacity-0")}>Main Menu</p>
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={cn(
                  "flex items-center gap-4 rounded-2xl px-4 py-4 text-sm font-bold transition-all duration-300 group relative",
                  isActive 
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20" 
                    : "text-gray-400 hover:text-white hover:bg-white/5",
                  !isSidebarOpen && "justify-center px-0 h-14"
                )}
                title={link.name}
              >
                <div className={cn("transition-transform duration-300 group-hover:scale-110", isActive && "text-white")}>
                  {link.icon}
                </div>
                {isSidebarOpen && (
                  <span className="flex-1">{link.name}</span>
                )}
                {isActive && isSidebarOpen && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_white]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <div className={cn("mb-4 p-4 rounded-2xl bg-white/5 border border-white/5", !isSidebarOpen && "hidden")}>
             <p className="text-xs text-gray-500 mb-1">Signed in as</p>
             <p className="text-sm font-bold truncate">Admin User</p>
          </div>
          <Button 
            variant="ghost" 
            className={cn(
              "w-full justify-start h-14 rounded-2xl text-red-400 hover:text-white hover:bg-red-500/20 transition-all font-bold", 
              !isSidebarOpen && "justify-center px-0"
            )}
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={20} className={cn(isSidebarOpen && "mr-3")} />
            {isSidebarOpen && "Sign Out"}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className={cn(
          "flex-1 transition-all duration-500 ease-in-out min-h-screen flex flex-col",
          isSidebarOpen ? "ml-72" : "ml-20"
        )}
      >
        <header className="h-20 bg-white/80 backdrop-blur-md border-b sticky top-0 z-40 px-8 flex items-center justify-between shadow-sm">
           <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Workspace /</span>
              <span className="text-sm font-black text-gray-900 uppercase tracking-widest">
                {pathname.split('/').pop()?.replace('-', ' ') || 'Overview'}
              </span>
           </div>
           
           <div className="flex items-center gap-4">
              <Link href="/" target="_blank" className="text-sm font-bold text-gray-500 hover:text-purple-600 transition-colors flex items-center gap-1.5">
                 View Live Site <LayoutDashboard size={14} />
              </Link>
              <div className="h-8 w-8 rounded-full bg-gray-100 border border-gray-200" />
           </div>
        </header>

        <div className="flex-1 p-10 max-w-[1600px] mx-auto w-full">
           {children}
        </div>
      </main>
    </div>
  );
}
