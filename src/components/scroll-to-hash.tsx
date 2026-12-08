"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function ScrollToHash() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const focus = searchParams.get("focus");
    if (focus !== "tiger") return;
    const el = document.getElementById("the-shrinking-tiger");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [searchParams]);

  return null;
}
