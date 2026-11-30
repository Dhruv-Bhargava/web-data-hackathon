"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ResearchRefresh() {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => router.refresh(), 3500);
    return () => clearInterval(timer);
  }, [router]);
  return null;
}
