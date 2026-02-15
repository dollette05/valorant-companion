import Image from "next/image";
import Link from "next/link";
import { getLatestValorantPatchNotes } from "@/lib/valorant-news";

export default async function Home() {
  const patchNotes = await getLatestValorantPatchNotes();

  return (
    <div className="min-h-screen">
      {/* Hero Introduction */}
      <section className="relative h-[60vh] bg-cover bg-center flex items-center justify-center text-center p-4" style={{ backgroundImage: "url('/valorant-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10 text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg">VALORANT Companion</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
            Valorant is a 5v5 character-based tactical shooter by Riot Games, combining precise gunplay with unique agent abilities.
          </p>
        </div>
      </section>

      <main className="container mx-auto p-8 text-white">
        {/* Latest Valorant Updates Section */}
        <section className="my-16">
          <h2 className="text-4xl font-bold text-center mb-10">Latest Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {patchNotes.length > 0 ? (
              patchNotes.map((note, index) => (
                <div key={index} className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">{note.title}</h3>
                    <p className="text-gray-300 mb-4">
                      Published on: {note.date}
                    </p>
                  </div>
                  <Link href={note.url} target="_blank" rel="noopener noreferrer" className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200 text-center">
                    Read More
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-gray-400 text-lg">
                Latest updates unavailable. Please check back later.
              </div>
            )}
          </div>
        </section>

        {/* Premier Information Section */}
        <section className="my-16 bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-4xl font-bold text-center mb-8">Premier Mode</h2>
          <p className="text-lg text-gray-200 mb-6 text-center max-w-3xl mx-auto">
            Premier is Valorant’s in-game competitive tournament system, allowing teams to compete in weekly matches and qualify for end-of-season playoffs.
          </p>
          <ul className="list-disc list-inside text-lg text-gray-200 space-y-3 mx-auto max-w-xl">
            <li>Weekly matches against similarly ranked teams</li>
            <li>Team-based ranking and progression</li>
            <li>Qualify for playoff tournaments to win exclusive rewards</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
