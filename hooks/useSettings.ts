"use client";

import { db } from '@/lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';

export interface WebsiteSettings {
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  logoUrl: string;
  faviconUrl: string;
  aboutText: string;
  aboutImageUrl: string;
  aboutHeadline: string;
  aboutExperienceYears: string;
  aboutProjectsCount: string;
  aboutAwardsCount: string;
  aboutClientsCount: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  behandeLink: string;
  dribbbleLink: string;
  instagramLink: string;
  linkedinLink: string;
  twitterLink: string;
  youtubeLink: string;
  whatsappLink: string;
  showWhatsapp: boolean;
  heroBadge: string;
  heroHeading: string;
  secondSectionTitle: string;
  secondSectionText: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButtonText: string;
  showInstagram: boolean;
  showTwitter: boolean;
  showLinkedin: boolean;
  showFacebook: boolean;
}

const defaultSettings: WebsiteSettings = {
  siteName: 'GrafxCore',
  siteTitle: 'GrafxCore',
  siteDescription: 'We craft powerful visuals through video editing and graphic design. Helping you stand out in a crowded digital world.',
  logoUrl: '',
  faviconUrl: '',
  aboutText: 'GrafxCore is a creative agency focused on delivering high-quality video editing and graphic design solutions. We help brands, creators, and businesses stand out through visually compelling content.',
  aboutImageUrl: '',
  aboutHeadline: 'We Turn Ideas Into Visual Reality',
  aboutExperienceYears: '5+',
  aboutProjectsCount: '100+',
  aboutAwardsCount: '10',
  aboutClientsCount: '50+',
  contactEmail: 'support@grafxcore.in',
  contactPhone: '8918197622',
  contactAddress: '',
  behandeLink: '#',
  dribbbleLink: '#',
  instagramLink: '#',
  linkedinLink: '#',
  twitterLink: '#',
  youtubeLink: '#',
  whatsappLink: '#',
  showWhatsapp: true,
  heroBadge: 'Elevate Your Brand Visuals',
  heroHeading: 'Creative Agency',
  secondSectionTitle: 'We Turn Ideas Into Visual Reality',
  secondSectionText: 'GrafxCore is a creative agency focused on delivering high-quality video editing and graphic design solutions. We help brands, creators, and businesses stand out through visually compelling content.',
  ctaTitle: 'READY TO START?',
  ctaSubtitle: "Let's create something extraordinary together. Your vision, our expertise.",
  ctaButtonText: 'Work With Us',
  showInstagram: true,
  showTwitter: true,
  showLinkedin: true,
  showFacebook: true,
};

export function useSettings() {
  const [settings, setSettings] = useState<WebsiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real-time listener for settings with error handling
    const unsub = onSnapshot(
      doc(db, 'settings', 'website'), 
      (doc) => {
        if (doc.exists()) {
          setSettings({ ...defaultSettings, ...doc.data() as WebsiteSettings });
        }
        setLoading(false);
      },
      (error) => {
        console.warn("Firestore access denied. Using default settings.", error.code);
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  return { settings, loading };
}
