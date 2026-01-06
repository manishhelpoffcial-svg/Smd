"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { db } from '@/lib/firebase';
import {
   addDoc,
   collection,
   deleteDoc,
   doc,
   getDocs,
   serverTimestamp,
   updateDoc
} from 'firebase/firestore';
import { AnimatePresence, motion } from 'framer-motion';
import {
   Briefcase,
   Edit2,
   Filter,
   Image as ImageIcon,
   Link as LinkIcon,
   Loader2,
   Plus,
   Search,
   Trash2,
   X
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface Project {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  subCategoryId: string;
  thumbnail: string;
  media: { type: string, url: string, name?: string }[];
  tags: string[];
  createdAt?: any;
}

interface Category { 
   id: string; 
   name: string; 
   subCategories: {id: string, name: string}[] 
}

export default function ProjectsCMS() {
   const [projects, setProjects] = useState<Project[]>([]);
   const [categories, setCategories] = useState<Category[]>([]);
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [loading, setLoading] = useState(true);
   const [uploading, setUploading] = useState(false);
   const [currentProject, setCurrentProject] = useState<Partial<Project>>({ title: '', description: '', categoryId: '', subCategoryId: '', thumbnail: '', media: [], tags: [] });
   const [newTag, setNewTag] = useState('');
   const [searchQuery, setSearchQuery] = useState('');

   useEffect(() => {
     fetchData();
   }, []);

   const fetchData = async () => {
      setLoading(true);
      try {
        const [c, p] = await Promise.all([
           getDocs(collection(db, 'categories')),
           getDocs(collection(db, 'projects'))
        ]);
        setCategories(c.docs.map(doc => ({id: doc.id, ...doc.data()} as Category)));
        setProjects(p.docs.map(doc => ({id: doc.id, ...doc.data()} as Project)).sort((a,b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
      } catch(e) { console.error(e); }
      setLoading(false);
   };

   const handleSave = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
         const data = { 
            ...currentProject, 
            updatedAt: serverTimestamp(),
            createdAt: currentProject.id ? currentProject.createdAt : serverTimestamp()
         };
         if (currentProject.id) {
            const { id, ...rest } = data;
            await updateDoc(doc(db, 'projects', id as string), rest);
         } else {
            await addDoc(collection(db, 'projects'), data);
         }
         setIsModalOpen(false);
         fetchData();
      } catch(e) { console.error(e); }
   };

   const handleDelete = async (id: string) => {
      if(confirm("Permanently delete this project from your workspace?")) {
         await deleteDoc(doc(db, 'projects', id));
         fetchData();
      }
   };

   const addTag = () => {
      if (newTag.trim()) {
         setCurrentProject(prev => ({ ...prev, tags: [...(prev.tags || []), newTag.trim()] }));
         setNewTag('');
      }
   }

   const filteredProjects = projects.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      categories.find(c => c.id === p.categoryId)?.name.toLowerCase().includes(searchQuery.toLowerCase())
   );

   return (
      <div className="space-y-10">
         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
               <h1 className="text-4xl font-black tracking-tighter text-gray-900 leading-none mb-2">Project Repository</h1>
               <p className="text-gray-500 font-medium">Manage your creative body of work and portfolio items.</p>
            </div>
            <Button size="lg" className="rounded-2xl bg-purple-600 hover:bg-purple-700 font-bold h-14 px-8 shadow-xl shadow-purple-200 group" onClick={() => { setCurrentProject({ title: '', description: '', categoryId: '', subCategoryId: '', thumbnail: '', media: [], tags: [] }); setIsModalOpen(true); }}>
               <Plus className="mr-2 h-5 w-5 transition-transform group-hover:rotate-90" /> New Project
            </Button>
         </div>

         <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 group">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-purple-600 transition-colors" />
               <Input 
                  placeholder="Search projects by title or category..." 
                  className="h-14 pl-12 rounded-2xl bg-white border-gray-100 shadow-sm focus:ring-purple-600/10 font-medium"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
               />
            </div>
            <Button variant="outline" className="h-14 px-6 rounded-2xl border-gray-100 bg-white font-bold text-gray-600 hover:bg-gray-50">
               <Filter className="mr-2 h-4 w-4" /> Filters
            </Button>
         </div>

         {loading ? (
            <div className="flex flex-col items-center justify-center p-40 space-y-4">
               <Loader2 className="animate-spin text-purple-600 w-10 h-10" />
               <p className="text-gray-400 font-black uppercase tracking-widest text-xs">Loading Workspace</p>
            </div>
         ) : filteredProjects.length === 0 ? (
            <div className="text-center p-40 bg-white rounded-[3rem] border border-dashed border-gray-200">
               <div className="h-20 w-20 bg-gray-50 rounded-3xl mx-auto flex items-center justify-center mb-6">
                  <Briefcase size={32} className="text-gray-300" />
               </div>
               <h3 className="text-2xl font-black tracking-tight text-gray-900 mb-2">No Projects Found</h3>
               <p className="text-gray-500 font-medium mb-8">Start by adding your first project to showcase your work.</p>
               <Button variant="outline" onClick={() => setIsModalOpen(true)} className="rounded-xl font-bold">Add Project Now</Button>
            </div>
         ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
               {filteredProjects.map(proj => (
                  <Card key={proj.id} className="rounded-[2.5rem] border-none shadow-2xl shadow-gray-100/30 overflow-hidden group relative transition-all duration-500 hover:-translate-y-2">
                     <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                        {proj.thumbnail ? (
                           <img src={proj.thumbnail} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        ) : (
                           <div className="w-full h-full flex items-center justify-center bg-gray-50">
                              <ImageIcon className="text-gray-200" size={48} />
                           </div>
                        )}
                        <div className="absolute inset-0 bg-gray-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                           <Button size="icon" className="h-12 w-12 rounded-2xl bg-white text-gray-900 hover:bg-gray-100" onClick={() => { setCurrentProject(proj); setIsModalOpen(true); }}>
                              <Edit2 size={18} />
                           </Button>
                           <Button size="icon" className="h-12 w-12 rounded-2xl bg-red-500 text-white hover:bg-red-600" onClick={() => handleDelete(proj.id)}>
                              <Trash2 size={18} />
                           </Button>
                        </div>
                     </div>
                     <CardContent className="p-8">
                        <div className="flex items-center gap-2 mb-3">
                           <Badge className="bg-purple-100 text-purple-600 hover:bg-purple-100 border-none px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
                              {categories.find(c => c.id === proj.categoryId)?.name || 'Uncategorized'}
                           </Badge>
                           <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-auto">{proj.media.length} ITEMS</span>
                        </div>
                        <h3 className="text-xl font-black tracking-tight text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-1">{proj.title}</h3>
                        <p className="text-gray-500 text-sm mt-2 line-clamp-2 font-medium">{proj.description}</p>
                     </CardContent>
                  </Card>
               ))}
            </div>
         )}

         {/* Modern Overlaid Modal */}
         <AnimatePresence>
            {isModalOpen && (
               <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <motion.div 
                     initial={{ opacity: 0 }} 
                     animate={{ opacity: 1 }} 
                     exit={{ opacity: 0 }} 
                     onClick={() => setIsModalOpen(false)}
                     className="absolute inset-0 bg-gray-900/60 backdrop-blur-xl"
                  />
                  <motion.div 
                     initial={{ opacity: 0, scale: 0.95, y: 20 }} 
                     animate={{ opacity: 1, scale: 1, y: 0 }} 
                     exit={{ opacity: 0, scale: 0.95, y: 20 }} 
                     className="w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl relative z-10 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
                  >
                        {/* Editor Side */}
                        <div className="flex-1 p-10 overflow-y-auto custom-scrollbar">
                           <div className="flex justify-between items-center mb-8">
                              <div>
                                 <h2 className="text-3xl font-black tracking-tighter text-gray-900 leading-none">{currentProject.id ? 'Edit Workspace' : 'New Project'}</h2>
                                 <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mt-2">{currentProject.id ? 'Refining Excellence' : 'Start Fresh'}</p>
                              </div>
                              <Button variant="ghost" size="icon" className="rounded-2xl hover:bg-gray-100 h-12 w-12" onClick={() => setIsModalOpen(false)}><X size={24}/></Button>
                           </div>

                           <form onSubmit={handleSave} className="space-y-8">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                 <div className="md:col-span-2 space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Project Master Title</label>
                                    <Input 
                                       className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                                       value={currentProject.title} 
                                       onChange={e => setCurrentProject({...currentProject, title: e.target.value})} 
                                       required 
                                       placeholder="Cyberpunk Concept..."
                                    />
                                 </div>
                                 <div className="md:col-span-2 space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Brief Description</label>
                                    <Textarea 
                                       className="min-h-[120px] rounded-[1.5rem] bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-medium p-6 resize-none" 
                                       value={currentProject.description} 
                                       onChange={e => setCurrentProject({...currentProject, description: e.target.value})} 
                                       required 
                                       placeholder="Describe the objective and outcome..."
                                    />
                                 </div>

                                 <div className="space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Primary Category</label>
                                    <select 
                                       className="flex h-14 w-full rounded-2xl border border-gray-100 bg-gray-50 px-6 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-600/10"
                                       value={currentProject.categoryId} 
                                       onChange={e => setCurrentProject({...currentProject, categoryId: e.target.value, subCategoryId: ''})}
                                       required
                                    >
                                       <option value="">Select Portfolio</option>
                                       {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                 </div>

                                 <div className="space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Focus Sub-Type</label>
                                    <select 
                                       className="flex h-14 w-full rounded-2xl border border-gray-100 bg-gray-50 px-6 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-600/10"
                                       value={currentProject.subCategoryId} 
                                       onChange={e => setCurrentProject({...currentProject, subCategoryId: e.target.value})}
                                    >
                                       <option value="">Refine Focus</option>
                                       {categories.find(c => c.id === currentProject.categoryId)?.subCategories.map(s => (
                                          <option key={s.id} value={s.id}>{s.name}</option>
                                       ))}
                                    </select>
                                 </div>

                                 <div className="md:col-span-2 space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Main Spotlight Image (Direct Link)</label>
                                    <div className="flex gap-6 items-center">
                                       <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200 overflow-hidden relative group cursor-pointer" onClick={() => {
                                          const url = prompt("Input Master Image Link:");
                                          if (url) setCurrentProject(prev => ({ ...prev, thumbnail: url }));
                                       }}>
                                          {currentProject.thumbnail ? (
                                             <img src={currentProject.thumbnail} className="w-full h-full object-cover" />
                                          ) : (
                                             <ImageIcon size={32} className="text-gray-200" />
                                          )}
                                       </div>
                                       <Button type="button" variant="outline" className="h-12 px-6 rounded-xl font-bold text-gray-600" onClick={() => {
                                          const url = prompt("Input Master Image Link:");
                                          if (url) setCurrentProject(prev => ({ ...prev, thumbnail: url }));
                                       }}>
                                          Set Master URL
                                       </Button>
                                    </div>
                                 </div>

                                 <div className="md:col-span-2 space-y-3">
                                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Tags & Keywords</label>
                                    <div className="flex gap-4">
                                       <Input value={newTag} onChange={e => setNewTag(e.target.value)} placeholder="e.g. Minimalist" className="h-14 rounded-2xl bg-gray-50 border-gray-100 font-bold" />
                                       <Button type="button" onClick={addTag} size="icon" className="h-14 w-14 rounded-2xl bg-gray-900 hover:bg-black"><Plus size={20}/></Button>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                       {currentProject.tags?.map((tag, i) => (
                                          <Badge key={i} className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-none px-4 py-2 rounded-xl text-xs font-bold gap-2">
                                             {tag}
                                             <button type="button" onClick={() => setCurrentProject(p => ({...p, tags: p.tags!.filter((_, idx) => idx !== i)}))} className="hover:text-red-500"><X size={14} /></button>
                                          </Badge>
                                       ))}
                                    </div>
                                 </div>
                              </div>
                              <Button type="submit" className="w-full h-16 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xl shadow-xl shadow-purple-200 transition-all">Save To Portfolio</Button>
                           </form>
                        </div>

                        {/* Inventory Side */}
                        <div className="w-full md:w-[380px] bg-gray-50 p-10 border-l border-gray-100 overflow-y-auto custom-scrollbar">
                           <div className="flex items-center gap-3 mb-8">
                              <div className="h-2 w-2 rounded-full bg-purple-600" />
                              <h3 className="font-black text-xs uppercase tracking-[0.2em] text-gray-900 leading-none">Gallery Inventory</h3>
                           </div>
                           
                           <div className="grid grid-cols-2 gap-4 mb-10">
                              <button onClick={() => { 
                                 const url = prompt("Input Resource Link:");
                                 if(url) setCurrentProject(p => ({...p, media: [...(p.media||[]), {type: 'image', url, name: 'Shot ' + ((p.media?.length || 0) + 1)}]}));
                              }} className="aspect-square bg-white border-2 border-dashed border-gray-200 rounded-[1.5rem] flex flex-col items-center justify-center gap-2 hover:border-purple-400 hover:bg-purple-50 transition-all group">
                                 <ImageIcon size={24} className="text-gray-300 group-hover:text-purple-600 transition-colors" />
                                 <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-purple-600">Snap</span>
                              </button>
                              <button onClick={() => { 
                                 const url = prompt("Input Social/Video Link:");
                                 if(url) setCurrentProject(p => ({...p, media: [...(p.media||[]), {type: 'link', url}]}));
                              }} className="aspect-square bg-white border-2 border-dashed border-gray-200 rounded-[1.5rem] flex flex-col items-center justify-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 transition-all group">
                                 <LinkIcon size={24} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
                                 <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-indigo-600">Link</span>
                              </button>
                           </div>

                           <div className="space-y-4">
                              {currentProject.media?.map((m, i) => (
                                 <div key={i} className="group relative bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all">
                                    <div className="h-14 w-14 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden border border-gray-100">
                                       {m.type === 'image' ? <img src={m.url} className="h-full w-full object-cover" /> : <LinkIcon className="h-5 w-5 text-gray-400" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                       <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest leading-none mb-2">{m.type}</p>
                                       <p className="text-sm font-bold text-gray-900 truncate">{m.name || 'Resource'}</p>
                                    </div>
                                    <button onClick={() => setCurrentProject(p => ({...p, media: p.media!.filter((_, idx) => idx !== i)}))} className="text-gray-300 hover:text-red-500 transition-colors">
                                       <X size={18} />
                                    </button>
                                 </div>
                              ))}
                           </div>
                        </div>
                  </motion.div>
               </div>
            )}
         </AnimatePresence>
      </div>
   );
}
