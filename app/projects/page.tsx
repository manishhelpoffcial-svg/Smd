"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/firebase";
import { useGSAP } from "@gsap/react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  subCategoryId: string;
  thumbnail: string;
  media: { type: string, url: string }[];
  tags: string[];
}

interface Category {
  id: string;
  name: string;
  subCategories: { id: string, name: string }[];
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const containerRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    async function fetchData() {
       try {
          const [catSnap, projSnap] = await Promise.all([
             getDocs(collection(db, 'categories')),
             getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')))
          ]);
          setCategories(catSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category)));
          const p = projSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
          setProjects(p);
       } catch (e) {
          console.error("Fetch error", e);
       } finally {
          setLoading(false);
       }
    }
    fetchData();
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => categories.find(c => c.id === p.categoryId)?.name === activeCategory);

  // GSAP Animation for Grid Items
  useGSAP(() => {
    if (!loading && filteredProjects.length > 0) {
      const cards = gsap.utils.toArray('.project-card');
      
      gsap.fromTo(cards, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          }
        }
      );
    }
  }, [loading, activeCategory, filteredProjects]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      
      <main className="flex-1 pt-40 pb-20" ref={containerRef}>
        <div className="container px-6 mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
            <div className="space-y-6" ref={titleRef}>
               <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-purple-600 font-bold uppercase tracking-widest text-xs"
               >
                  Portfolio
               </motion.span>
               <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-8xl font-black tracking-tighter text-[#1a1a1a] leading-none"
               >
                  Our Work.
               </motion.h1>
               <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-500 text-xl md:text-2xl max-w-xl leading-relaxed font-medium"
               >
                  A curation of digital experiences designed to define brands and engage users through visual storytelling.
               </motion.p>
            </div>
            
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.2 }}
               className="flex flex-wrap gap-3"
            >
              <FilterButton 
                 active={activeCategory === "All"} 
                 onClick={() => setActiveCategory("All")}
              >
                 All Work
              </FilterButton>
              {categories.map(cat => (
                <FilterButton
                  key={cat.id}
                  active={activeCategory === cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                >
                  {cat.name}
                </FilterButton>
              ))}
            </motion.div>
          </div>

          {/* Grid */}
          {loading ? (
             <div className="flex justify-center py-32"><Loader2 className="animate-spin w-10 h-10 text-purple-600" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
                {filteredProjects.map((project, i) => {
                  // Span Logic for Masonry-like feel
                  const isLarge = i % 3 === 0;
                  const colSpan = isLarge ? "lg:col-span-8" : "lg:col-span-4";
                  
                  return (
                    <div
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className={`project-card group cursor-pointer relative ${colSpan}`}
                    >
                       <div className={`w-full overflow-hidden rounded-[2rem] bg-gray-50 relative border border-gray-100 group-hover:border-purple-200 transition-all duration-500 shadow-sm hover:shadow-2xl ${isLarge ? 'aspect-[16/9]' : 'aspect-[1/1]'}`}>
                          {(project.thumbnail || project.media[0]?.url) ? (
                              <img 
                                 src={project.thumbnail || project.media[0]?.url} 
                                 alt={project.title} 
                                 className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                              />
                          ) : (
                             <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-300">
                                <span className="text-xs uppercase font-bold tracking-widest text-gray-200">No Image</span>
                             </div>
                          )}
                          
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-purple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                             <div className="transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-white/80 text-xs font-bold uppercase tracking-widest mb-3 block">
                                   {categories.find(c => c.id === project.categoryId)?.name}
                                </span>
                                <h3 className="text-3xl font-black text-white mb-4 leading-tight">{project.title}</h3>
                                <div className="flex items-center gap-3 text-white font-bold text-sm">
                                   <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-white group-hover:text-purple-600 transition-all">
                                      <ArrowUpRight className="w-4 h-4" />
                                   </div>
                                   <span>View Details</span>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  );
                })}
            </div>
          )}

          {filteredProjects.length === 0 && !loading && (
             <div className="py-32 text-center">
                <p className="text-gray-400 text-xl font-medium">No projects found in this category.</p>
             </div>
          )}

        </div>
      </main>

      {/* Project Modal */}
      <AnimatePresence>
         {selectedProject && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10">
                   <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setSelectedProject(null)}
                      className="absolute inset-0 bg-gray-900/60 backdrop-blur-xl"
                   />
                   
                   <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 30 }} 
                      animate={{ opacity: 1, scale: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.9, y: 30 }} 
                      className="relative w-full max-w-7xl h-[90vh] bg-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] rounded-[3rem] overflow-hidden flex flex-col lg:flex-row z-10"
                   >
                      <Button variant="ghost" size="icon" className="absolute top-6 right-6 z-20 rounded-full bg-white/80 backdrop-blur-md text-gray-900 shadow-sm" onClick={() => setSelectedProject(null)}>
                         <X className="w-6 h-6" />
                      </Button>

                      {/* Carousel Section */}
                      <div className="lg:w-2/3 h-[40vh] lg:h-full bg-gray-50 relative flex items-center justify-center p-4 lg:p-10">
                         <Carousel 
                             thumbnail={selectedProject.thumbnail} 
                             media={selectedProject.media} 
                         />
                      </div>

                      {/* Info Section */}
                      <div className="lg:w-1/3 h-full overflow-y-auto bg-white border-t lg:border-t-0 lg:border-l border-gray-100 flex flex-col">
                         <div className="p-10 lg:p-12 flex-1">
                             <div className="flex justify-between items-start mb-10">
                                <div className="px-4 py-1.5 rounded-full bg-purple-50 text-purple-600 font-bold text-xs tracking-widest uppercase">
                                   {categories.find(c => c.id === selectedProject.categoryId)?.name}
                                </div>
                             </div>
                             
                             <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">{selectedProject.title}</h2>
                             
                             <div className="space-y-6 text-gray-500 leading-relaxed font-medium text-lg">
                                 {selectedProject.description.split(/(https?:\/\/[^\s]+)/g).map((part, i) => 
                                   part.match(/^https?:\/\//) ? (
                                      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 hover:underline break-all inline-flex items-center gap-1.5 font-bold">{part} <ArrowUpRight className="w-3 h-3"/></a>
                                   ) : part
                                 )}
                             </div>

                             <div className="mt-12 pt-10 border-t border-gray-100">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Technologies</h4>
                                <div className="flex flex-wrap gap-3">
                                   {selectedProject.tags.map(tag => (
                                      <Badge key={tag} variant="secondary" className="bg-gray-50 text-gray-600 border-none px-4 py-2 text-sm font-bold rounded-lg">{tag}</Badge>
                                   ))}
                                </div>
                             </div>
                         </div>

                         <div className="p-10 border-t border-gray-100 bg-gray-50/50">
                            <Button size="lg" className="w-full rounded-full h-16 text-lg font-black bg-purple-600 hover:bg-purple-700 shadow-xl shadow-purple-100" asChild>
                               <a href="/contact">Inquire Project</a>
                            </Button>
                         </div>
                      </div>
                   </motion.div>
            </div>
         )}
      </AnimatePresence>
    
      <Footer />
    </div>
  );
}

function FilterButton({ active, children, onClick }: { active: boolean, children: React.ReactNode, onClick: () => void }) {
   return (
      <button 
         onClick={onClick}
         className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
            active 
               ? "bg-purple-600 text-white shadow-xl shadow-purple-100" 
               : "bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-900"
         }`}
      >
         {children}
      </button>
   );
}

function Carousel({ thumbnail, media }: { thumbnail: string, media: { type: string, url: string }[] }) {
    const allSlides = thumbnail 
        ? [{ type: 'image', url: thumbnail }, ...media] 
        : media;
    
    const [index, setIndex] = useState(0);

    const next = () => setIndex((i) => (i + 1) % allSlides.length);
    const prev = () => setIndex((i) => (i - 1 + allSlides.length) % allSlides.length);

    if (allSlides.length === 0) return <div className="text-muted-foreground text-sm">No media available</div>;

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        {allSlides[index].type === 'image' ? (
                            <img src={allSlides[index].url} className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" draggable={false} />
                        ) : (
                             <div className="bg-card border border-border rounded-2xl p-10 text-center max-w-sm backdrop-blur-sm shadow-xl">
                                <p className="font-bold text-foreground mb-6">External Link / Resource</p>
                                <Button asChild variant="outline" className="border-border text-foreground hover:bg-muted transition-colors rounded-full">
                                    <a href={allSlides[index].url} target="_blank">Open Link <ArrowUpRight className="ml-2 w-4 h-4"/></a>
                                </Button>
                             </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
            
            {allSlides.length > 1 && (
                <>
                    <Button variant="ghost" size="icon" className="absolute left-0 z-20 rounded-full bg-background/20 hover:bg-background/50 text-foreground border border-border backdrop-blur-md w-12 h-12" onClick={prev}>
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="absolute right-0 z-20 rounded-full bg-background/20 hover:bg-background/50 text-foreground border border-border backdrop-blur-md w-12 h-12" onClick={next}>
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                    
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 z-20 px-4 py-2 rounded-full bg-background/40 backdrop-blur-md border border-border">
                        {allSlides.map((_, i) => (
                            <button 
                                key={i}
                                onClick={() => setIndex(i)} 
                                className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'bg-foreground w-6' : 'bg-muted-foreground/30 w-1.5 hover:bg-muted-foreground/50'}`} 
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
