"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number; // GSAP y-percent movement
}

export default function ParallaxImage({ src, alt, className, speed = 20 }: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current && imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: speed,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom", // when top of container hits bottom of viewport
            end: "bottom top", // when bottom of container hits top of viewport
            scrub: true,
          },
        });
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        fill
        className="object-cover scale-125 origin-center"
      />
    </div>
  );
}
