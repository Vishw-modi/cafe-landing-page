import ScrollSection from "@/components/motion/ScrollSection";
import TextReveal from "@/components/motion/TextReveal";
import ParallaxImage from "@/components/ui/ParallaxImage";

export default function StoryBrewing() {
  return (
    <ScrollSection className="md:flex-row flex-col items-center justify-between px-8 md:px-24">
      <div className="w-full md:w-5/12 hidden md:block pr-12">
        <ParallaxImage 
          src="https://images.unsplash.com/photo-1495474472205-16284eb8629b?q=80&w=1200&auto=format&fit=crop"
          alt="Coffee roasting process"
          className="w-full h-[60vh] rounded-2xl shadow-2xl shadow-cafe-900/50"
          speed={15}
        />
      </div>
      <div className="z-10 w-full md:w-6/12 max-w-xl">
        <TextReveal 
          text="02. The Craft" 
          as="h2" 
          className="font-serif text-4xl md:text-6xl text-cafe-200 mb-8" 
        />
        <TextReveal 
          text="Roasted in small batches and precision-ground, we extract the delicate notes of chocolate, stone fruit, and caramel. The perfect temperature and pressure transform potential into liquid gold."
          as="p" 
          className="font-sans text-lg md:text-xl text-cafe-100 leading-relaxed font-light"
          delay={0.2}
        />
      </div>
    </ScrollSection>
  );
}
