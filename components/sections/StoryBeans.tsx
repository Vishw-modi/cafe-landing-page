import ScrollSection from "@/components/motion/ScrollSection";
import TextReveal from "@/components/motion/TextReveal";

export default function StoryBeans() {
  return (
    <ScrollSection pin className="items-start justify-center text-left px-8 md:px-24">
      <div className="z-10 max-w-xl">
        <TextReveal 
          text="01. The Origin" 
          as="h2" 
          className="font-serif text-4xl md:text-6xl text-cafe-200 mb-8" 
        />
        <TextReveal 
          text="Sourced from the highest altitudes, every bean is hand-selected to ensure only the most profound flavors make it into your cup. Our relationships with ethical farmers guarantee a pure, sustainable harvest."
          as="p" 
          className="font-sans text-lg md:text-xl text-cafe-100 leading-relaxed font-light"
          delay={0.2}
        />
      </div>
    </ScrollSection>
  );
}
