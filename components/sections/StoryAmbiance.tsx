import ScrollSection from "@/components/motion/ScrollSection";
import TextReveal from "@/components/motion/TextReveal";

export default function StoryAmbiance() {
  return (
    <ScrollSection pin className="items-center justify-center text-center px-4">
      <div className="z-10 flex flex-col items-center gap-10 bg-cafe-900/60 backdrop-blur-md p-10 md:p-16 rounded-[3rem] border border-cafe-800 shadow-2xl">
        <TextReveal 
          text="Experience Aura" 
          as="h2" 
          className="font-serif text-5xl md:text-7xl text-cafe-50" 
        />
        <TextReveal 
          text="Atmosphere built on warmth, sound, and a reverence for time well spent." 
          as="p" 
          className="font-sans text-xl md:text-2xl text-cafe-200 font-light max-w-2xl"
          delay={0.2}
        />
        <button className="mt-8 px-10 py-4 bg-cafe-400 hover:bg-cafe-300 text-cafe-950 font-medium tracking-widest uppercase text-sm rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-cafe-400/20">
          Reserve a Table
        </button>
      </div>
    </ScrollSection>
  );
}
