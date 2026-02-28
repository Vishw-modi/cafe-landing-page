import SceneView from "@/components/canvas/SceneView";
import Hero from "@/components/sections/Hero";
import StoryBeans from "@/components/sections/StoryBeans";
import StoryBrewing from "@/components/sections/StoryBrewing";
import StoryServing from "@/components/sections/StoryServing";
import StoryAmbiance from "@/components/sections/StoryAmbiance";

export default function Home() {
  return (
    <main className="relative w-full bg-cafe-900 overflow-hidden">
      {/* 3D Canvas Layer - Fixed in Background */}
      <SceneView />

      {/* DOM Layer - Scrolls normally, some sections get pinned */}
      <div className="relative z-10 w-full flex flex-col">
        <Hero />
        
        {/* Spacer for transition */}
        <div className="h-[20vh] w-full" />
        
        <StoryBeans />
        
        <div className="h-[30vh] w-full" />
        
        <StoryBrewing />
        
        <div className="h-[30vh] w-full" />
        
        <StoryServing />
        
        <div className="h-[20vh] w-full" />
        
        <StoryAmbiance />
      </div>
    </main>
  );
}
