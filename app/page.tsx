"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/hooks/useSettings";
import { db } from "@/lib/firebase";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Project {
  id: string;
  title: string;
  thumbnail: string;
  categoryId: string;
}

export default function Home() {
  const { settings } = useSettings();
  const [recentProjects, setRecentProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const secondSectionRef = useRef<HTMLDivElement>(null);
  const ctaSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchRecent() {
       try {
          const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(3));
          const snap = await getDocs(q);
          setRecentProjects(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project)));
       } catch (e) {
          console.error(e);
       } finally {
          setLoadingProjects(false);
       }
    }
    fetchRecent();

    const ctx = gsap.context(() => {
      // Hero Animations
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      
      tl.from(badgeRef.current, { y: 20, opacity: 0, duration: 1 })
        .from(title1Ref.current, { y: 50, opacity: 0, duration: 1.2 }, "-=0.6")
        .from(title2Ref.current, { y: 50, opacity: 0, duration: 1.2 }, "-=1")
        .from(subtextRef.current, { y: 20, opacity: 0, duration: 1 }, "-=0.8")
        .from(buttonsRef.current, { y: 20, opacity: 0, duration: 1 }, "-=0.6");

      // Scroll Animations for Second Section
      gsap.from(secondSectionRef.current, {
        scrollTrigger: {
          trigger: secondSectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
      });

      // Scroll Animations for CTA Section
      gsap.from(ctaSectionRef.current, {
        scrollTrigger: {
          trigger: ctaSectionRef.current,
          start: "top 80%",
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white selection:bg-purple-600 selection:text-white">
      <Header />
      
      <main className="flex-1">
        {/* Modern Clean Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
          {/* Animated Background Blobs */}
          <div className="absolute inset-0 z-0 pointer-events-none">
             <motion.div 
               animate={{ 
                 x: [0, 50, 0],
                 y: [0, 30, 0]
               }}
               transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
               className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] bg-purple-100/40 rounded-full blur-[150px]" 
             />
             <motion.div 
               animate={{ 
                 x: [0, -40, 0],
                 y: [0, -50, 0]
               }}
               transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
               className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-indigo-50/30 rounded-full blur-[120px]" 
             />
          </div>

          <div className="container max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">
             <div ref={badgeRef} className="mb-10">
                <span className="inline-block py-2.5 px-6 rounded-full bg-purple-50 border border-purple-100 text-xs font-black tracking-[0.2em] text-purple-600 uppercase">
                   {settings.heroBadge || 'Elevate Your Brand Visuals'}
                </span>
             </div>

             <h1 className="text-6xl md:text-8xl lg:text-[120px] font-black tracking-tighter text-[#1a1a1a] leading-[0.95] mb-10">
                <span ref={title1Ref} className="block">{settings.siteName || 'GrafxCore'}</span>
                <span ref={title2Ref} className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600">
                   {settings.heroHeading || 'Creative Agency'}
                </span>
             </h1>

             <p ref={subtextRef} className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-14 font-medium">
                {settings.siteDescription || 'We craft powerful visuals through video editing and graphic design. Helping you stand out in a crowded digital world.'}
             </p>

             <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button size="lg" className="h-16 px-12 rounded-full text-lg bg-gray-900 hover:bg-black text-white font-bold shadow-2xl shadow-gray-200 border-none transition-all hover:scale-105 active:scale-95" asChild>
                   <Link href="/projects">Our Portfolio</Link>
                </Button>
                <Button variant="outline" size="lg" className="h-16 px-12 rounded-full text-lg border-2 border-gray-100 text-gray-900 font-bold hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 group" asChild>
                   <Link href="/contact" className="gap-2">
                     Get in Touch <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                   </Link>
                </Button>
             </div>
          </div>
          
          {/* Decorative Mouse Scroll */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3">
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">Scroll</span>
             <div className="w-[1px] h-16 bg-gradient-to-b from-gray-200 to-transparent" />
          </div>
        </section>

        {/* Second Section: Ideas to Reality */}
        <section className="py-40 px-6 bg-white relative overflow-hidden border-y border-gray-50">
           <div ref={secondSectionRef} className="container max-w-5xl mx-auto text-center relative z-10">
              <span className="text-purple-600 font-black uppercase tracking-[0.3em] text-[10px] mb-8 block">Our Vision</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-[#1a1a1a] mb-12 leading-[1.1]">
                 We Turn Ideas Into <br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
                    {settings.secondSectionTitle || 'Visual Reality'}
                 </span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-500 leading-relaxed mb-16 max-w-3xl mx-auto font-medium">
                 {settings.secondSectionText || settings.aboutText || 'GrafxCore is a creative agency focused on delivering high-quality video editing and graphic design solutions. We help brands, creators, and businesses stand out through visually compelling content.'}
              </p>
              <Button size="lg" className="h-16 px-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold transition-all shadow-xl shadow-purple-100 hover:scale-105" asChild>
                 <Link href="/about">Discover More</Link>
              </Button>
           </div>
           
           {/* Floating Circles Decor */}
           <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 opacity-50" />
           <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50" />
        </section>

        {/* RECENT WORK SECTION */}
        <section className="py-40 px-6 bg-gray-50/50">
           <div className="container max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
                 <div className="space-y-6">
                    <span className="text-purple-600 font-black uppercase tracking-[0.3em] text-[10px]">Selected Work</span>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-[#1a1a1a]">Recent Projects.</h2>
                 </div>
                 <Link href="/projects" className="group flex items-center gap-3 text-lg font-black hover:text-purple-600 transition-colors">
                    View All Projects <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                 </Link>
              </div>

              {loadingProjects ? (
                 <div className="flex justify-center py-20"><Loader2 className="animate-spin w-10 h-10 text-purple-600" /></div>
              ) : (
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {recentProjects.map((project, i) => (
                       <Link 
                        href="/projects" 
                        key={project.id}
                        className="group relative block aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
                       >
                          <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                             <h3 className="text-2xl font-black text-white mb-2">{project.title}</h3>
                             <div className="flex items-center gap-2 text-white/80 text-sm font-bold">
                                <span>See Project</span>
                                <ArrowUpRight className="w-4 h-4" />
                             </div>
                          </div>
                       </Link>
                    ))}
                 </div>
              )}
           </div>
        </section>

        {/* NEW SECTION: Ready to Start (Whole Section) */}
        <section className="bg-[#050505] py-40 px-6 relative overflow-hidden">
          {/* Animated Background detail */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
          
          <div ref={ctaSectionRef} className="container max-w-6xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-16">
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-6xl md:text-[100px] font-black text-white tracking-tighter leading-[0.9] mb-10">
                  {settings.ctaTitle?.split(' ')[0] || 'READY'} TO <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">
                    {settings.ctaTitle?.split(' ').slice(1).join(' ') || 'START?'}
                  </span>
                </h2>
                <p className="text-gray-400 text-xl md:text-2xl font-medium max-w-md mx-auto md:mx-0">
                  {settings.ctaSubtitle || "Let's create something extraordinary together. Your vision, our expertise."}
                </p>
              </div>

              <div className="shrink-0">
                <Link 
                  href="/contact"
                  className="group relative flex items-center gap-6 bg-white text-black pl-12 pr-6 py-8 rounded-full font-black text-2xl hover:bg-purple-600 hover:text-white transition-all duration-500 shadow-2xl hover:scale-110 active:scale-95"
                >
                  {settings.ctaButtonText || 'Work With Us'} 
                  <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-white/20 group-hover:rotate-45 transition-all">
                    <ArrowUpRight className="w-8 h-8 font-black" />
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Large Background Text */}
          <div className="absolute -bottom-20 -left-20 text-[30vw] font-black text-white/[0.03] leading-none pointer-events-none select-none uppercase whitespace-nowrap">
            CONTACT
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
