import { getAgents, getAgent } from '@/lib/valorant-content';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Agent } from '@/lib/types';

interface AgentDetailPageProps {
  params: {
    uuid: string;
  };
}

export async function generateStaticParams() {
  const agents = await getAgents();
  return agents.map((agent) => ({
    uuid: agent.uuid,
  }));
}

export default async function AgentDetailPage({ params }: AgentDetailPageProps) {
  const agent = await getAgent(params.uuid);

  if (!agent) {
    notFound();
  }

  return (
    <main className="container mx-auto p-6 lg:p-12">
      <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden md:flex">
        <div className="md:flex-shrink-0 relative w-full md:w-1/2 lg:w-2/5 aspect-w-1 aspect-h-1 md:aspect-none">
          {agent.fullPortraitV2 ? (
            <Image
              src={agent.fullPortraitV2}
              alt={agent.displayName}
              fill={true}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              className="rounded-t-xl md:rounded-l-xl md:rounded-t-none"
              priority
            />
          ) : (
            <div className="h-full w-full bg-gray-700 flex items-center justify-center">
              <span className="text-white text-xl">No Portrait Available</span>
            </div>
          )}
        </div>
        <div className="p-8 md:w-1/2 lg:w-3/5">
          <h1 className="text-5xl font-extrabold text-red-500 mb-4">{agent.displayName}</h1>
          {agent.role && (
            <span className={`inline-block px-4 py-2 text-lg font-semibold rounded-full mb-6 ${
              agent.role.displayName === 'Duelist' ? 'bg-red-600' :
              agent.role.displayName === 'Controller' ? 'bg-blue-600' :
              agent.role.displayName === 'Initiator' ? 'bg-yellow-600' :
              agent.role.displayName === 'Sentinel' ? 'bg-green-600' :
              'bg-gray-600'
            } text-white`}>
              {agent.role.displayName}
            </span>
          )}
          <p className="text-gray-300 text-lg leading-relaxed mb-8">{agent.description}</p>

          <h2 className="text-3xl font-bold text-white mb-4">Abilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {agent.abilities.map((ability, index) => (
              <div key={index} className="bg-gray-700 p-5 rounded-lg flex items-center space-x-4">
                {ability.displayIcon && (
                  <div className="flex-shrink-0 relative w-12 h-12">
                    <Image
                      src={ability.displayIcon}
                      alt={ability.displayName}
                      fill={true}
                      sizes="48px"
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-semibold text-white">{ability.displayName}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
