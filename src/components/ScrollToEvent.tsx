"use client";

import { useEffect } from "react";

export function ScrollToEvent({ id }: { id: string }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }, [id]);

  return null;
}
