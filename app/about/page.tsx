"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/hooks/useSettings";
import { motion } from "framer-motion";
import Link from "next/link";

export default function About() {
  const { settings } = useSettings();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      
      <main className="flex-1 pt-40 pb-20">
        <div className="container px-6 mx-auto">
          
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            {/* Visual */}
             <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="w-full lg:w-[500px] shrink-0"
             >
                <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-2xl group">
                   {settings.aboutImageUrl ? (
                      <img 
                        src={settings.aboutImageUrl} 
                        alt="Profile" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                      />
                   ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-50 relative overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-tr from-purple-100/50 to-indigo-50/50" />
                         <span className="relative z-10 text-gray-300 font-bold text-xl uppercase tracking-widest">No Image</span>
                      </div>
                   )}
                </div>
             </motion.div>

            {/* Text Content */}
             <div className="flex-1 space-y-12">
                <motion.div
                   initial={{ opacity: 0, y: 30 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.8 }}
                >
                   <span className="text-purple-600 font-black tracking-widest uppercase text-xs mb-6 block">Our Story</span>
                   <h1 className="text-5xl md:text-7xl font-black text-[#1a1a1a] leading-none mb-10 tracking-tighter">
                      {settings.aboutHeadline || "Creating digital experiences that matter."}
                   </h1>
                </motion.div>

                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.2, duration: 0.8 }}
                   className="text-gray-500 font-medium leading-relaxed max-w-2xl text-xl"
                >
                   <p className="whitespace-pre-wrap">
                      {settings.aboutText || "I am a passionate designer and developer focused on building brands and digital products. With a keen eye for detail and a love for clean code, I bridge the gap between design and technology."}
                   </p>
                </motion.div>

                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.4, duration: 0.8 }}
                   className="grid grid-cols-2 gap-10 py-10 border-y border-gray-100"
                >
                   <StatItem number={settings.aboutExperienceYears || '5+'} label="Years Experience" />
                   <StatItem number={settings.aboutProjectsCount || '100+'} label="Projects Done" />
                   <StatItem number={settings.aboutAwardsCount || '10'} label="Recognition" />
                   <StatItem number={settings.aboutClientsCount || '50+'} label="Happy Clients" />
                </motion.div>

                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.5 }}
                >
                   <Button size="lg" className="h-16 px-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-black text-lg transition-all shadow-xl shadow-purple-100" asChild>
                      <Link href="/contact">Get in Touch</Link>
                   </Button>
                </motion.div>
             </div>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}

function StatItem({ number, label }: { number: string, label: string }) {
   return (
      <div className="space-y-2">
         <h3 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900">{number}</h3>
         <p className="text-xs font-bold uppercase tracking-widest text-purple-600">{label}</p>
      </div>
   );
}
