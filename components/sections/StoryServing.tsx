import ScrollSection from "@/components/motion/ScrollSection";
import TextReveal from "@/components/motion/TextReveal";
import ParallaxImage from "@/components/ui/ParallaxImage";

export default function StoryServing() {
  return (
    <ScrollSection className="md:flex-row-reverse flex-col items-center justify-between px-8 md:px-24">
      <div className="w-full md:w-5/12 hidden md:block pl-12">
        <ParallaxImage 
          src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1200&auto=format&fit=crop"
          alt="Latte art serving"
          className="w-full h-[70vh] rounded-t-full shadow-2xl shadow-cafe-900/50"
          speed={-15}
        />
      </div>
      <div className="z-10 w-full md:w-6/12 max-w-xl">
        <TextReveal 
          text="03. The Pour" 
          as="h2" 
          className="font-serif text-4xl md:text-6xl text-cafe-200 mb-8" 
        />
        <TextReveal 
          text="A steady hand and an artist's eye. Our baristas temper milk to an exacting microfoam, weaving it into patterns that delight the absolute senses before the first sip is even taken."
          as="p" 
          className="font-sans text-lg md:text-xl text-cafe-100 leading-relaxed font-light"
          delay={0.2}
        />
      </div>
    </ScrollSection>
  );
}
