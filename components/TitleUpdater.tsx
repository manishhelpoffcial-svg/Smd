"use client";

import { useSettings } from "@/hooks/useSettings";
import { useEffect } from "react";

export default function TitleUpdater() {
  const { settings } = useSettings();

  useEffect(() => {
    if (settings.siteTitle) {
      document.title = settings.siteTitle;
    }
  }, [settings.siteTitle]);

  return null;
}
