"use client";

import { useSettings } from "@/hooks/useSettings";
import { useEffect } from "react";

export default function FaviconUpdater() {
  const { settings } = useSettings();

  useEffect(() => {
    if (settings.faviconUrl) {
      const link = (document.querySelector("link[rel*='icon']") || document.createElement('link')) as HTMLLinkElement;
      link.type = 'image/x-icon';
      link.rel = 'shortcut icon';
      link.href = settings.faviconUrl;
      document.getElementsByTagName('head')[0].appendChild(link);
    }
  }, [settings.faviconUrl]);

  return null;
}
