"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { db } from '@/lib/firebase';
import { cn } from "@/lib/utils";
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Check, Globe, Image as ImageIcon, Link as LinkIcon, Loader2, MapPin, MessageCircle, Phone, Save, User, UserCheck, Youtube } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SettingsCMS() {
  const [settings, setSettings] = useState({
    siteName: '',
    siteTitle: '',
    siteDescription: '',
    logoUrl: '',
    faviconUrl: '',
    aboutText: '',
    aboutImageUrl: '',
    aboutHeadline: '',
    aboutExperienceYears: '',
    aboutProjectsCount: '',
    aboutAwardsCount: '',
    aboutClientsCount: '',
    contactEmail: '',
    contactPhone: '',
    contactAddress: '',
    behandeLink: '',
    dribbbleLink: '',
    instagramLink: '',
    linkedinLink: '',
    twitterLink: '',
    youtubeLink: '',
    whatsappLink: '',
    showWhatsapp: true,
    heroBadge: '',
    heroHeading: '',
    secondSectionTitle: '',
    secondSectionText: '',
    ctaTitle: '',
    ctaSubtitle: '',
    ctaButtonText: '',
    showInstagram: true,
    showTwitter: true,
    showLinkedin: true,
    showFacebook: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const docRef = doc(db, 'settings', 'website');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setSettings(prev => ({...prev, ...docSnap.data()}));
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'website'), settings);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      console.error(e);
      alert('Failed to save settings');
    }
    setSaving(false);
  };

  const handleLogoUpload = async () => {
     const url = prompt("Please enter the direct URL for your logo (e.g., from Imgur, Dropbox, or GitHub):");
     if (url) {
        setSettings(prev => ({ ...prev, logoUrl: url }));
     }
  };

  const handleFaviconUpload = async () => {
    const url = prompt("Please enter the direct URL for your Favicon (.ico or .png):");
    if (url) {
       setSettings(prev => ({ ...prev, faviconUrl: url }));
    }
 };

 const handleAboutImageUpload = async () => {
   const url = prompt("Please enter the direct URL for your profile image (e.g., from Imgur, Dropbox, or GitHub):");
   if (url) {
      setSettings(prev => ({ ...prev, aboutImageUrl: url }));
   }
};

  if (loading) return <div className="flex items-center justify-center p-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div>
           <h1 className="text-4xl font-black tracking-tighter text-gray-900 leading-none mb-2">System Settings</h1>
           <p className="text-gray-500 font-medium">Configure your global brand identity and landing page content.</p>
        </div>
        <Button 
          onClick={handleSave}
          disabled={saving}
          size="lg"
          className={cn(
            "h-14 px-10 rounded-2xl font-bold transition-all shadow-xl",
            success ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200" : "bg-purple-600 hover:bg-purple-700 shadow-purple-200"
          )}
        >
          {saving ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : success ? <Check className="mr-2 h-5 w-5" /> : <Save className="mr-2 h-5 w-5" />}
          {success ? 'All Changes Saved' : 'Update Platform'}
        </Button>
      </div>

      <form onSubmit={handleSave} className="space-y-12">
        
        {/* Branding Section */}
        <Card className="rounded-[2.5rem] border-none shadow-2xl shadow-gray-100/50 overflow-hidden">
          <CardHeader className="p-10 pb-6 bg-gray-50/50 border-b border-gray-100/50">
             <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shadow-inner">
                   <Globe size={24} />
                </div>
                <div>
                   <CardTitle className="text-2xl font-black tracking-tight">Brand Identity</CardTitle>
                   <CardDescription className="font-medium">Core information for header, metadata, and SEO.</CardDescription>
                </div>
             </div>
          </CardHeader>
          <CardContent className="p-10 pt-8 space-y-8 bg-white">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Official Site Name</label>
                   <Input 
                      className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                      value={settings.siteName} 
                      onChange={(e) => setSettings({...settings, siteName: e.target.value})} 
                      placeholder="e.g. GrafxCore" 
                   />
                </div>
                <div className="space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Browser Title Feed</label>
                   <Input 
                      className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                      value={settings.siteTitle} 
                      onChange={(e) => setSettings({...settings, siteTitle: e.target.value})} 
                      placeholder="e.g. Portfolio | Creative Agency" 
                   />
                </div>
                <div className="md:col-span-2 space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Meta Description (SEO)</label>
                   <Textarea 
                      className="min-h-[120px] rounded-[1.5rem] bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-medium p-6 resize-none" 
                      value={settings.siteDescription} 
                      onChange={(e) => setSettings({...settings, siteDescription: e.target.value})} 
                      placeholder="Describe your agency for search engines..." 
                   />
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">System Logo (SVG/PNG)</label>
                    <div className="flex items-center gap-6 p-4 rounded-3xl bg-gray-50 border border-dashed border-gray-200 hover:border-purple-300 transition-colors group cursor-pointer" onClick={handleLogoUpload}>
                        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 overflow-hidden group-hover:scale-105 transition-transform">
                            {settings.logoUrl ? (
                                <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" />
                            ) : (
                                <ImageIcon className="text-gray-300" size={32} />
                            )}
                        </div>
                        <div className="flex-1">
                           <p className="text-sm font-bold text-gray-700 mb-1">Upload Brand Mark</p>
                           <p className="text-xs text-gray-400 font-medium">Recommended: 512x512px</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Favicon Asset</label>
                    <div className="flex items-center gap-6 p-4 rounded-3xl bg-gray-50 border border-dashed border-gray-200 hover:border-indigo-300 transition-colors group cursor-pointer" onClick={handleFaviconUpload}>
                        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 overflow-hidden group-hover:scale-105 transition-transform">
                            {settings.faviconUrl ? (
                                <img src={settings.faviconUrl} alt="Favicon" className="w-10 h-10 object-contain" />
                            ) : (
                                <Globe className="text-gray-300" size={32} />
                            )}
                        </div>
                        <div className="flex-1">
                           <p className="text-sm font-bold text-gray-700 mb-1">Set Browser Icon</p>
                           <p className="text-xs text-gray-400 font-medium">Recommended: 32x32px .ico</p>
                        </div>
                    </div>
                </div>
             </div>
          </CardContent>
        </Card>

        {/* Home Page Content Section */}
        <Card className="rounded-[2.5rem] border-none shadow-2xl shadow-gray-100/50 overflow-hidden">
          <CardHeader className="p-10 pb-6 bg-gray-50/50 border-b border-gray-100/50">
             <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-inner">
                   <ImageIcon size={24} />
                </div>
                <div>
                   <CardTitle className="text-2xl font-black tracking-tight">Main Landing Content</CardTitle>
                   <CardDescription className="font-medium">Hero section and visual reality introduction.</CardDescription>
                </div>
             </div>
          </CardHeader>
          <CardContent className="p-10 pt-8 space-y-10 bg-white">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Hero Pill Badge</label>
                   <Input 
                      className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                      value={settings.heroBadge} 
                      onChange={(e) => setSettings({...settings, heroBadge: e.target.value})} 
                      placeholder="Elevate Your Brand Visuals" 
                   />
                </div>
                <div className="space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Hero Sub-Text (Gradient)</label>
                   <Input 
                      className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                      value={settings.heroHeading} 
                      onChange={(e) => setSettings({...settings, heroHeading: e.target.value})} 
                      placeholder="Creative Agency" 
                   />
                </div>
                <div className="md:col-span-2 space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Intro Section Title</label>
                   <Input 
                      className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                      value={settings.secondSectionTitle} 
                      onChange={(e) => setSettings({...settings, secondSectionTitle: e.target.value})} 
                      placeholder="Visual Reality" 
                   />
                </div>
                <div className="md:col-span-2 space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Intro Section Description</label>
                   <Textarea 
                      className="min-h-[120px] rounded-[1.5rem] bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-medium p-6 resize-none" 
                      value={settings.secondSectionText} 
                      onChange={(e) => setSettings({...settings, secondSectionText: e.target.value})} 
                      placeholder="We turn ideas into reality..." 
                   />
                </div>
             </div>

             <div className="pt-10 border-t border-gray-100 space-y-8">
                <div className="flex items-center gap-3">
                   <div className="h-2 w-2 rounded-full bg-purple-600" />
                   <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-900">Call to Action (Ready to Start)</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">CTA Main Heading</label>
                      <Input 
                         className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                         value={settings.ctaTitle} 
                         onChange={(e) => setSettings({...settings, ctaTitle: e.target.value})} 
                         placeholder="READY TO START?" 
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Button Label</label>
                      <Input 
                         className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold px-6" 
                         value={settings.ctaButtonText} 
                         onChange={(e) => setSettings({...settings, ctaButtonText: e.target.value})} 
                         placeholder="Work With Us" 
                      />
                   </div>
                   <div className="md:col-span-2 space-y-3">
                      <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">CTA Supporting Text</label>
                      <Textarea 
                         className="min-h-[100px] rounded-[1.5rem] bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-medium p-6 resize-none" 
                         value={settings.ctaSubtitle} 
                         onChange={(e) => setSettings({...settings, ctaSubtitle: e.target.value})} 
                         placeholder="Let's create something extraordinary..." 
                      />
                   </div>
                </div>
             </div>
          </CardContent>
        </Card>

        {/* About CMS Section */}
        <Card className="rounded-[2.5rem] border-none shadow-2xl shadow-gray-100/50 overflow-hidden">
          <CardHeader className="p-10 pb-6 bg-gray-50/50 border-b border-gray-100/50">
             <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-inner">
                   <User size={24} />
                </div>
                <div>
                   <CardTitle className="text-2xl font-black tracking-tight">About Story</CardTitle>
                   <CardDescription className="font-medium">Content for your bio and professional experience.</CardDescription>
                </div>
             </div>
          </CardHeader>
          <CardContent className="p-10 pt-8 space-y-12 bg-white">
             <div className="flex flex-col lg:flex-row gap-12"> 
                {/* About Image */}
                <div className="lg:w-1/3 space-y-4">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Story Visual (Aspect 4:5)</label>
                   <div className="aspect-[4/5] bg-gray-50 rounded-[2rem] flex items-center justify-center border-2 border-dashed border-gray-200 hover:border-blue-400 transition-all overflow-hidden relative group cursor-pointer" onClick={handleAboutImageUpload}>
                      {settings.aboutImageUrl ? (
                        <img src={settings.aboutImageUrl} alt="Profile" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : (
                        <div className="text-center p-6 transition-transform group-hover:scale-110">
                           <UserCheck className="mx-auto h-12 w-12 text-gray-200 mb-3" />
                           <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Set Profile Image</p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                   </div>
                </div>

                {/* About Content */}
                <div className="lg:w-2/3 space-y-8">
                     <div className="space-y-3">
                        <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Main Headline</label>
                        <Input 
                           className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-blue-600/10 font-bold px-6" 
                           value={settings.aboutHeadline} 
                           onChange={(e) => setSettings({...settings, aboutHeadline: e.target.value})} 
                           placeholder="Designing with purpose..." 
                        />
                     </div>
                     <div className="space-y-3">
                        <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Professional Narrative</label>
                        <Textarea 
                           className="min-h-[280px] rounded-[2rem] bg-gray-50 border-gray-100 focus:bg-white focus:ring-blue-600/10 font-medium p-8 resize-none leading-relaxed" 
                           value={settings.aboutText} 
                           onChange={(e) => setSettings({...settings, aboutText: e.target.value})} 
                           placeholder="Tell your professional story..." 
                        />
                     </div>
                </div>
             </div>

             <div className="pt-10 border-t border-gray-100">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1 mb-6 block">Performance Metrics & Experience</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <StatInput label="Years Exp." value={settings.aboutExperienceYears} onChange={(v: string) => setSettings({...settings, aboutExperienceYears: v})} />
                  <StatInput label="Projects" value={settings.aboutProjectsCount} onChange={(v: string) => setSettings({...settings, aboutProjectsCount: v})} />
                  <StatInput label="Awards" value={settings.aboutAwardsCount} onChange={(v: string) => setSettings({...settings, aboutAwardsCount: v})} />
                  <StatInput label="Clients" value={settings.aboutClientsCount} onChange={(v: string) => setSettings({...settings, aboutClientsCount: v})} />
                </div>
             </div>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <Card className="rounded-[2.5rem] border-none shadow-2xl shadow-gray-100/50 overflow-hidden">
          <CardHeader className="p-10 pb-6 bg-gray-50/50 border-b border-gray-100/50">
             <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
                   <Phone size={24} />
                </div>
                <div>
                   <CardTitle className="text-2xl font-black tracking-tight">Contact & Socials</CardTitle>
                   <CardDescription className="font-medium">How the world reaches out to you.</CardDescription>
                </div>
             </div>
          </CardHeader>
          <CardContent className="p-10 pt-8 space-y-10 bg-white">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Official Email</label>
                   <Input className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-emerald-600/10 font-bold px-6" value={settings.contactEmail} onChange={(e) => setSettings({...settings, contactEmail: e.target.value})} />
                </div>
                <div className="space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Business Phone</label>
                   <Input className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-emerald-600/10 font-bold px-6" value={settings.contactPhone} onChange={(e) => setSettings({...settings, contactPhone: e.target.value})} />
                </div>
                <div className="md:col-span-2 space-y-3">
                   <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Physical Location</label>
                   <div className="relative group">
                      <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
                      <Input className="h-14 pl-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-emerald-600/10 font-bold" placeholder="e.g. London, United Kingdom" value={settings.contactAddress} onChange={(e) => setSettings({...settings, contactAddress: e.target.value})} />
                   </div>
                </div>
             </div>
             
             <div className="space-y-8 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between">
                   <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-900 flex items-center gap-3">
                      <LinkIcon size={16} className="text-purple-600" /> Professional Channels
                   </h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <SocialInput icon={<MessageCircle size={18} />} placeholder="WhatsApp Link" value={settings.whatsappLink} onChange={(v: string) => setSettings({...settings, whatsappLink: v})} />
                   <SocialInput icon={<Youtube size={18} />} placeholder="YouTube Channel" value={settings.youtubeLink} onChange={(v: string) => setSettings({...settings, youtubeLink: v})} />
                   <Input className="h-14 rounded-2xl bg-gray-50 border-gray-100 font-bold px-6" placeholder="Instagram URL" value={settings.instagramLink} onChange={(e) => setSettings({...settings, instagramLink: e.target.value})} />
                   <Input className="h-14 rounded-2xl bg-gray-50 border-gray-100 font-bold px-6" placeholder="Twitter URL" value={settings.twitterLink} onChange={(e) => setSettings({...settings, twitterLink: e.target.value})} />
                   <Input className="h-14 rounded-2xl bg-gray-50 border-gray-100 font-bold px-6" placeholder="Behance URL" value={settings.behandeLink} onChange={(e) => setSettings({...settings, behandeLink: e.target.value})} />
                   <Input className="h-14 rounded-2xl bg-gray-50 border-gray-100 font-bold px-6" placeholder="LinkedIn URL" value={settings.linkedinLink} onChange={(e) => setSettings({...settings, linkedinLink: e.target.value})} />
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-purple-50/50 rounded-[2rem] border border-purple-100/50">
                   <SocialToggle id="showInsta" label="Instagram" checked={settings.showInstagram} onChange={(v: boolean) => setSettings({...settings, showInstagram: v})} />
                   <SocialToggle id="showTwitter" label="Twitter" checked={settings.showTwitter} onChange={(v: boolean) => setSettings({...settings, showTwitter: v})} />
                   <SocialToggle id="showLinkedin" label="LinkedIn" checked={settings.showLinkedin} onChange={(v: boolean) => setSettings({...settings, showLinkedin: v})} />
                   <SocialToggle id="showFacebook" label="Facebook" checked={settings.showFacebook} onChange={(v: boolean) => setSettings({...settings, showFacebook: v})} />
                </div>
                
                <div className="flex items-center gap-4 p-6 rounded-2xl bg-gray-50 border border-gray-100">
                   <input 
                      type="checkbox" 
                      id="showWhatsapp" 
                      checked={settings.showWhatsapp} 
                      onChange={e => setSettings({...settings, showWhatsapp: e.target.checked})} 
                      className="h-6 w-6 rounded-lg accent-gray-900" 
                   />
                   <label htmlFor="showWhatsapp" className="text-sm font-black uppercase tracking-widest text-gray-700 cursor-pointer">Display WhatsApp Portal on Contact Page</label>
                </div>
             </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

interface StatInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
}

function StatInput({ label, value, onChange }: StatInputProps) {
   return (
      <div className="space-y-3">
         <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</p>
         <Input 
            className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-blue-600/10 font-black text-lg px-6" 
            value={value} 
            onChange={(e) => onChange(e.target.value)} 
            placeholder="0" 
         />
      </div>
   );
}

interface SocialInputProps {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}

function SocialInput({ icon, placeholder, value, onChange }: SocialInputProps) {
   return (
      <div className="relative group">
         <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors">
            {icon}
         </div>
         <Input 
            className="h-14 pl-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white focus:ring-purple-600/10 font-bold" 
            placeholder={placeholder} 
            value={value} 
            onChange={(e) => onChange(e.target.value)} 
         />
      </div>
   );
}

interface SocialToggleProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

function SocialToggle({ id, label, checked, onChange }: SocialToggleProps) {
   return (
      <div className="flex items-center gap-3 py-2">
         <input 
            type="checkbox" 
            id={id} 
            checked={checked} 
            onChange={e => onChange(e.target.checked)} 
            className="h-5 w-5 rounded-md accent-purple-600" 
         />
         <label htmlFor={id} className="text-[10px] font-black uppercase tracking-widest text-gray-600 cursor-pointer">{label}</label>
      </div>
   );
}
