"use client";

import React, { useRef, useEffect, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  pin?: boolean;
}

export default function ScrollSection({ children, className, pin = false }: ScrollSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      if (pin && sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%", // Keep pinned for 1.5x its height to allow storytelling inside
          pin: true,
          pinSpacing: true,
          scrub: 1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [pin]);

  return (
    <section ref={sectionRef} className={cn("relative min-h-screen w-full flex flex-col items-center justify-center", className)}>
      {children}
    </section>
  );
}
