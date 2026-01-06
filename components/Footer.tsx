"use client";

import { useSettings } from '@/hooks/useSettings';
import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 overflow-hidden relative border-t border-white/5">
      {/* Decorative Gradient Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-purple-500/20 group-hover:scale-110 transition-transform">
                {settings.siteName.charAt(0) || 'G'}
              </div>
              <span className="text-3xl font-bold tracking-tighter">
                {settings.siteName || 'GrafxCore'}
              </span>
            </Link>

            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              {settings.siteDescription ||
                'We craft powerful visuals through video editing and graphic design. Helping you stand out in a crowded digital world.'}
            </p>

            {/* Socials */}
            <div className="flex gap-4 pt-4">
              {[
                { icon: <Instagram size={24} />, href: settings.instagramLink, show: settings.showInstagram },
                { icon: <Twitter size={24} />, href: settings.twitterLink, show: settings.showTwitter },
                { icon: <Linkedin size={24} />, href: settings.linkedinLink, show: settings.showLinkedin },
                { icon: <Facebook size={24} />, href: '#', show: settings.showFacebook },
              ]
                .filter(s => s.show)
                .map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all duration-500 hover:-translate-y-2 shadow-lg"
                  >
                    {social.icon}
                  </a>
                ))}
            </div>
          </div>

          {/* Links Column */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">
              Navigation
            </h4>
            <div className="flex flex-col gap-6 text-xl font-bold">
              <Link href="/" className="hover:text-purple-500 transition-colors inline-flex items-center gap-2 group">
                Home <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
              <Link href="/projects" className="hover:text-purple-500 transition-colors inline-flex items-center gap-2 group">
                Work <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
              <Link href="/about" className="hover:text-purple-500 transition-colors inline-flex items-center gap-2 group">
                About <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
              <Link href="/contact" className="hover:text-purple-500 transition-colors inline-flex items-center gap-2 group">
                Contact <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            </div>
          </div>

          {/* Contact Column */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">
              Get in Touch
            </h4>
            <div className="space-y-8">
              <div className="group cursor-pointer">
                <div className="flex items-center gap-4 text-gray-400 group-hover:text-purple-500 transition-colors mb-2">
                  <Mail size={18} />
                  <span className="text-sm font-black uppercase tracking-widest">
                    Email Us
                  </span>
                </div>
                <p className="text-xl font-bold break-all">
                  {settings.contactEmail || 'support@grafxcore.in'}
                </p>
              </div>

              <div className="group cursor-pointer">
                <div className="flex items-center gap-4 text-gray-400 group-hover:text-purple-500 transition-colors mb-2">
                  <Phone size={18} />
                  <span className="text-sm font-black uppercase tracking-widest">
                    Call Us
                  </span>
                </div>
                <p className="text-xl font-bold">
                  {settings.contactPhone || '8918197622'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-sm font-medium text-gray-500">
          <p>
            © {new Date().getFullYear()} {settings.siteName || 'GrafxCore'}. All rights reserved.
          </p>

          <div className="flex gap-10">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>

          <p>
            Made by{" "}
            <a
              href="https://discord.gg/njy4uCaPUn"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-400 hover:text-white transition-colors duration-200"
            >
              PixelDev
            </a>
          </p>
        </div>
      </div>

      {/* Background Text Decor */}
      <div className="absolute -bottom-10 -right-20 text-[20vw] font-black text-white/[0.02] leading-none pointer-events-none select-none uppercase">
        {settings.siteName.split(' ')[0] || 'GRAFX'}
      </div>
    </footer>
  );
}
