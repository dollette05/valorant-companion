import LatestUpdates from "@/components/LatestUpdates";
import PremierMode from "@/components/home/PremierMode"; // Import PremierMode
import { getNewestAgent, getMaps } from "@/lib/valorant-content";
import { Agent, MapItem } from "@/lib/types"; // Import Agent and MapItem types

export default async function Home() {
  const newestAgent: Agent | null = await getNewestAgent();
  const maps: MapItem[] = await getMaps();

  return (
    <div className="min-h-screen">
      {/* Hero Introduction */}
      <section className="relative h-[60vh] flex items-center justify-center text-center p-4 overflow-hidden">
        {/* Base dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A] opacity-90"></div>
        
        {/* Geometric pattern overlay */}
        <div className="absolute inset-0 z-0 opacity-10" style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 1px, rgba(255,255,255,0.05) 1px, rgba(255,255,255,0.05) 2px)",
          backgroundSize: "4px 4px",
        }}></div>

        {/* Red glow blobs (blurred) */}
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute -top-1/4 -left-1/4 w-1/3 h-1/3 bg-red-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow delay-500"></div>

        {/* Existing text content */}
        <div className="relative z-10 text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg">VALORANT Companion</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
            Valorant is a 5v5 character-based tactical shooter by Riot Games, combining precise gunplay with unique agent abilities.
          </p>
        </div>
      </section>

      <main className="container mx-auto p-8 text-white">
        <LatestUpdates newestAgent={newestAgent} maps={maps} />

        <PremierMode />
      </main>
    </div>
  );
}
