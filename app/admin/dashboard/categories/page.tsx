"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { db } from '@/lib/firebase';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    updateDoc
} from 'firebase/firestore';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ArrowRight,
    Edit2,
    FolderPlus,
    FolderTree,
    Loader2,
    Plus,
    Tags,
    Trash2,
    X
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface SubCategory {
  id: string;
  name: string;
}

interface Category {
  id: string;
  name: string;
  subCategories: SubCategory[];
}

export default function CategoriesCMS() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Partial<Category>>({ name: '', subCategories: [] });
  const [newSubCat, setNewSubCat] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'categories'), orderBy('name'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
      setCategories(data);
    } catch(e) {
      console.error(e);
    }
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentCategory.id) {
        const { id, ...data } = currentCategory;
        await updateDoc(doc(db, 'categories', id), data);
      } else {
        await addDoc(collection(db, 'categories'), currentCategory);
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch(e) {
      console.error(e);
      alert('Failed to save');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Permanently remove this portfolio category? This action may impact how projects are displayed.')) {
      await deleteDoc(doc(db, 'categories', id));
      fetchCategories();
    }
  };

  const addSubCat = () => {
    if (newSubCat.trim()) {
      setCurrentCategory({
        ...currentCategory,
        subCategories: [...(currentCategory.subCategories || []), { id: Date.now().toString(), name: newSubCat.trim() }]
      });
      setNewSubCat('');
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h1 className="text-4xl font-black tracking-tighter text-gray-900 leading-none mb-2">Category Architecture</h1>
           <p className="text-gray-500 font-medium">Define and organize the structural hierarchy of your creative work.</p>
        </div>
        <Button size="lg" className="rounded-2xl bg-gray-900 hover:bg-black font-bold h-14 px-8 shadow-xl shadow-gray-200 group" onClick={() => { setCurrentCategory({ name: '', subCategories: [] }); setIsModalOpen(true); }}>
          <FolderPlus className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" /> Create Category
        </Button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center p-40 space-y-4">
           <Loader2 className="animate-spin text-purple-600 w-10 h-10" />
           <p className="text-gray-400 font-black uppercase tracking-widest text-xs">Mapping Structure</p>
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center p-40 bg-white rounded-[3rem] border border-dashed border-gray-200">
           <div className="h-20 w-20 bg-gray-50 rounded-3xl mx-auto flex items-center justify-center mb-6">
              <FolderTree size={32} className="text-gray-300" />
           </div>
           <h3 className="text-2xl font-black tracking-tight text-gray-900 mb-2">No Categories Defined</h3>
           <p className="text-gray-500 font-medium mb-8">Establish your first category to start organizing projects.</p>
           <Button variant="outline" onClick={() => setIsModalOpen(true)} className="rounded-xl font-bold">Add Category Now</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Card key={cat.id} className="rounded-[2.5rem] border-none shadow-2xl shadow-gray-100/30 overflow-hidden bg-white group transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-10">
                <div className="flex justify-between items-start mb-10">
                  <div className="flex items-center gap-5">
                     <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-[1.5rem] flex items-center justify-center shadow-inner transition-transform group-hover:scale-110 duration-500">
                        <FolderTree size={28} />
                     </div>
                     <div>
                        <h3 className="text-xl font-black tracking-tight text-gray-900 group-hover:text-purple-600 transition-colors">{cat.name}</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{cat.subCategories?.length || 0} Specializations</p>
                     </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="rounded-xl hover:bg-gray-50 h-10 w-10" onClick={() => { setCurrentCategory(cat); setIsModalOpen(true); }}>
                      <Edit2 size={16} className="text-gray-400" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-xl hover:bg-red-50 h-10 w-10" onClick={() => handleDelete(cat.id)}>
                      <Trash2 size={16} className="text-red-400 group-hover:text-red-500" />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-3">
                   {cat.subCategories?.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {cat.subCategories.map(sub => (
                           <Badge key={sub.id} className="bg-gray-50 text-gray-500 hover:bg-gray-100 border-none px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest leading-none">
                              {sub.name}
                           </Badge>
                        ))}
                      </div>
                   ) : (
                      <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-dashed border-gray-200">
                         <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                         <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No specialized fields</p>
                      </div>
                   )}
                </div>

                <Button variant="ghost" className="w-full mt-10 rounded-2xl bg-gray-50 hover:bg-purple-600 hover:text-white font-bold h-12 gap-2 group/btn transition-all" onClick={() => { setCurrentCategory(cat); setIsModalOpen(true); }}>
                   Edit Structure <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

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
                  className="w-full max-w-xl bg-white rounded-[3rem] shadow-2xl relative z-10 overflow-hidden"
               >
                  <Card className="border-none shadow-none">
                     <CardHeader className="p-10 pb-6 border-b border-gray-50 flex flex-row items-center justify-between">
                        <div>
                           <CardTitle className="text-3xl font-black tracking-tighter text-gray-900">{currentCategory.id ? 'Refine Identity' : 'Structural Setup'}</CardTitle>
                           <CardDescription className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-2">Manage category & specializations</CardDescription>
                        </div>
                        <Button variant="ghost" size="icon" className="rounded-2xl hover:bg-gray-100 h-12 w-12" onClick={() => setIsModalOpen(false)}><X size={24}/></Button>
                     </CardHeader>
                     <CardContent className="p-10 space-y-10 pt-8">
                        <form onSubmit={handleSave} className="space-y-10">
                           <div className="space-y-3">
                              <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Category Title</label>
                              <Input 
                                 className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                                 required 
                                 value={currentCategory.name} 
                                 onChange={e => setCurrentCategory({...currentCategory, name: e.target.value})} 
                                 placeholder="e.g. Motion Graphics" 
                              />
                           </div>
                           
                           <div className="space-y-6 pt-6 border-t border-gray-50">
                              <div className="flex items-center gap-3">
                                 <Tags size={18} className="text-purple-600" />
                                 <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Add Specialized Fields</label>
                              </div>
                              <div className="flex gap-4">
                                 <Input 
                                    className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                                    value={newSubCat} 
                                    onChange={e => setNewSubCat(e.target.value)} 
                                    placeholder="e.g. 2D Animation" 
                                 />
                                 <Button type="button" onClick={addSubCat} size="icon" className="h-14 w-14 rounded-2xl bg-gray-900 hover:bg-black"><Plus size={20}/></Button>
                              </div>
                              <div className="flex flex-wrap gap-2 pt-2">
                                 {currentCategory.subCategories?.map(sub => (
                                    <Badge key={sub.id} className="bg-purple-50 text-purple-600 hover:bg-purple-100 border-none pl-4 pr-2 py-2 rounded-xl flex items-center gap-3 text-xs font-bold">
                                       {sub.name}
                                       <button type="button" onClick={() => setCurrentCategory(c => ({...c, subCategories: c.subCategories!.filter(s => s.id !== sub.id)}))} className="text-purple-300 hover:text-red-500 transition-colors">
                                          <X size={14} />
                                       </button>
                                    </Badge>
                                 ))}
                              </div>
                           </div>
                           
                           <Button type="submit" className="w-full h-16 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xl shadow-xl shadow-purple-200 transition-all">Save Structure</Button>
                        </form>
                     </CardContent>
                  </Card>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
}

