"use client";

import { Button } from "@/components/ui/button";
import { useSettings } from '@/hooks/useSettings';
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from "next-themes";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Portfolio', href: '/projects' },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-white/80 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      )}>
        <div className="container mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              {settings.logoUrl ? (
                 <img src={settings.logoUrl} alt="Logo" className="w-10 h-10 object-contain" />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-purple-200 group-hover:scale-110 transition-transform">
                  {settings.siteName.charAt(0) || 'G'}
                </div>
              )}
              <span className="text-xl font-bold text-gray-900 tracking-tight">{settings.siteName || 'GrafxCore'}</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={cn(
                    "text-sm font-semibold transition-all hover:text-purple-600",
                    pathname === link.href ? "text-purple-600" : "text-gray-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
               <div className="hidden md:block">
                  <ThemeToggle />
               </div>
               <Button asChild className="rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold h-11 px-8 shadow-lg shadow-purple-100 transition-all hover:scale-105 active:scale-95">
                 <Link href="/contact">Contact Us</Link>
               </Button>
               <Button variant="ghost" size="icon" className="md:hidden text-gray-900" onClick={() => setMobileMenuOpen(true)}>
                 <Menu className="w-6 h-6" />
               </Button>
            </div>
        </div>
      </header>


      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[60] bg-background/95 md:hidden flex flex-col p-6"
          >
             <div className="flex justify-between items-center mb-8">
                <ThemeToggle />
                <Button variant="ghost" size="icon" className="text-foreground rounded-full bg-foreground/10 hover:bg-foreground/20" onClick={() => setMobileMenuOpen(false)}>
                    <X className="h-5 w-5" />
                </Button>
             </div>

             <nav className="flex flex-col gap-6 mt-10">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + (i * 0.1) }}
                  >
                    <Link 
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "text-5xl font-black tracking-tighter transition-all flex items-center gap-4 group",
                        pathname === link.href ? "text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-indigo-400" />
                    </Link>
                  </motion.div>
                ))}
             </nav>
             
             <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               transition={{ delay: 0.5 }}
               className="mt-auto"
             >
                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-border/40">
                    <p className="text-muted-foreground text-sm mb-2">Have a project in mind?</p>
                    <a href="mailto:hello@example.com" className="text-xl font-bold text-foreground block truncate">
                        {settings.contactEmail || 'Send an email'}
                    </a>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="rounded-full w-9 h-9 bg-background/50 hover:bg-background/80 border border-border/40 shadow-sm transition-all text-secondary-foreground"
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-indigo-400" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
