"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  as?: any; // Bypassing React type limitations for dynamic components
}

export default function TextReveal({
  text,
  className,
  delay = 0,
  direction = "up",
  as: Component = "span",
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const yOffset = direction === "up" ? 50 : direction === "down" ? -50 : 0;
    const xOffset = direction === "left" ? 50 : direction === "right" ? -50 : 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-word",
        { y: yOffset, x: xOffset, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          delay: delay,
          stagger: 0.05,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [delay, direction]);

  return (
    <Component ref={containerRef} className={cn("inline-flex flex-wrap gap-x-[0.25em]", className)}>
      {text.split(" ").map((word: string, index: number) => (
        <span key={index} className="overflow-hidden inline-flex">
          <span className="reveal-word inline-block">{word}</span>
        </span>
      ))}
    </Component>
  );
}
