"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSettings } from "@/hooks/useSettings";
import { motion } from "framer-motion";
import { Loader2, Mail, Phone } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { settings } = useSettings();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSuccess(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      
      <main className="flex-1 pt-40 pb-20 flex flex-col items-center justify-center relative overflow-hidden">
         {/* Subtle Background Detail */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-50 rounded-full blur-[120px] pointer-events-none" />
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[120px] pointer-events-none" />

         <div className="container px-6 mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row gap-20 items-center">
               
               {/* Left: Info */}
               <div className="lg:w-1/2 space-y-12">
                  <motion.div
                     initial={{ opacity: 0, y: 30 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.8 }}
                  >
                     <span className="text-purple-600 font-black tracking-widest uppercase text-xs mb-6 block">Contact Us</span>
                     <h1 className="text-5xl md:text-[80px] font-black tracking-tighter text-[#1a1a1a] mb-10 leading-[0.9]">
                        Let's start <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">something.</span>
                     </h1>
                     <p className="text-xl md:text-2xl text-gray-500 max-w-md leading-relaxed font-medium">
                        Interested in working together? Fill out the form or reach out directly. We're always open to new projects.
                     </p>
                  </motion.div>

                  <motion.div 
                     initial={{ opacity: 0, x: -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: 0.2, duration: 0.8 }}
                     className="space-y-8"
                  >
                     <ContactItem icon={<Mail className="w-5 h-5"/>} label="Email" value={settings.contactEmail || "support@grafxcore.in"} href={`mailto:${settings.contactEmail}`} />
                     <ContactItem icon={<Phone className="w-5 h-5"/>} label="Phone" value={settings.contactPhone || "8918197622"} href={`tel:${settings.contactPhone}`} />
                  </motion.div>
                  
                  {settings.showWhatsapp && settings.whatsappLink && (
                      <motion.div
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.4 }}
                      >
                         <Button size="lg" className="h-16 px-10 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold gap-3 shadow-xl shadow-green-100 transition-all hover:scale-105 active:scale-95" asChild>
                            <a href={settings.whatsappLink} target="_blank" rel="noopener noreferrer">
                               Chat on WhatsApp
                            </a>
                         </Button>
                      </motion.div>
                  )}
               </div>

               {/* Right: Clean Form */}
               <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="lg:w-1/2 w-full"
               >
                  <div className="bg-white border border-gray-100 rounded-[3rem] p-8 md:p-12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative">
                     {success ? (
                        <div className="h-[450px] flex flex-col items-center justify-center text-center space-y-6">
                           <div className="w-20 h-20 rounded-full bg-green-50 text-green-500 flex items-center justify-center mb-2">
                              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                           </div>
                           <h3 className="text-3xl font-black text-gray-900">Message Sent!</h3>
                           <p className="text-gray-500 font-medium text-lg">We'll get back to you as soon as possible.</p>
                           <Button variant="outline" className="mt-4 rounded-full px-8 h-12 border-gray-200 text-gray-900 font-bold hover:bg-gray-50" onClick={() => setSuccess(false)}>
                              Send another
                           </Button>
                        </div>
                     ) : (
                        <form onSubmit={handleSubmit} className="space-y-8">
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-3">
                                 <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Name</label>
                                 <Input placeholder="Your Name" className="bg-gray-50 border-gray-100 text-gray-900 placeholder:text-gray-300 h-14 rounded-2xl focus-visible:ring-purple-600/20 px-6 font-medium" required />
                              </div>
                              <div className="space-y-3">
                                 <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Email</label>
                                 <Input type="email" placeholder="Email Address" className="bg-gray-50 border-gray-100 text-gray-900 placeholder:text-gray-300 h-14 rounded-2xl focus-visible:ring-purple-600/20 px-6 font-medium" required />
                              </div>
                           </div>
                           
                           <div className="space-y-3">
                              <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Message</label>
                              <Textarea placeholder="How can we help you?" className="bg-gray-50 border-gray-100 text-gray-900 placeholder:text-gray-300 min-h-[160px] rounded-2xl focus-visible:ring-purple-600/20 p-6 font-medium resize-none shadow-none" required />
                           </div>

                           <Button type="submit" size="lg" className="w-full h-16 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-lg shadow-xl shadow-purple-100 transition-all hover:scale-[1.02] active:scale-95" disabled={loading}>
                              {loading ? <Loader2 className="animate-spin" /> : "Send Message"}
                           </Button>
                        </form>
                     )}
                  </div>
               </motion.div>
            </div>
         </div>
      </main>

      <Footer />
    </div>
  );
}

function ContactItem({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href?: string }) {
   const Content = (
      <div className="flex items-center gap-6 group cursor-pointer">
         <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
            {icon}
         </div>
         <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-300 mb-1">{label}</p>
            <p className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors tracking-tight">{value}</p>
         </div>
      </div>
   );

   if (href) return <a href={href} className="block">{Content}</a>;
   return Content;
}
