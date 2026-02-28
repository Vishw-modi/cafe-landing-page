import ScrollSection from "@/components/motion/ScrollSection";
import TextReveal from "@/components/motion/TextReveal";

export default function Hero() {
  return (
    <ScrollSection pin className="items-center justify-center text-center">
      <div className="z-10 flex flex-col items-center gap-6 px-4">
        <TextReveal 
          text="THE ART OF COFFEE" 
          as="h1" 
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-widest text-cafe-100 uppercase"
          delay={0.2} 
        />
        <TextReveal 
          text="A cinematic journey from bean to cup" 
          as="p" 
          className="font-sans text-lg md:text-xl text-cafe-200 tracking-wide font-light max-w-lg"
          delay={0.6} 
        />
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-pulse opacity-70">
        <span className="text-cafe-300 text-xs tracking-[0.3em] uppercase">Scroll to Explore</span>
      </div>
    </ScrollSection>
  );
}
