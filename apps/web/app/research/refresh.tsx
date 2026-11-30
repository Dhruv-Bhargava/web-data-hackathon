"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ResearchRefresh() {
  const router = useRouter();
  useEffect(() => {
    function refreshVisible() {
      if (document.visibilityState === "visible") router.refresh();
    }
    const timer = setInterval(refreshVisible, 6000);
    document.addEventListener("visibilitychange", refreshVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshVisible);
    };
  }, [router]);
  return null;
}
