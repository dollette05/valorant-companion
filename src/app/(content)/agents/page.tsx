import { getAgents } from '@/lib/valorant-content';
import AgentFilters from '@/components/AgentFilters';
import { Agent } from '@/lib/types';

export default async function AgentsPage() {
  const agents: Agent[] = await getAgents();

  // Extract unique role display names and ensure 'All' is the first option
  const roles = [
    'All',
    ...Array.from(new Set(
      agents.map(agent => agent.role?.displayName).filter((name): name is string => name !== undefined)
    )).sort() // Sort roles alphabetically, excluding 'All'
  ];

  return (
    <main className="container mx-auto p-4 md:p-8 lg:p-12">
      <h1 className="text-4xl font-bold mb-8 text-white">Valorant Agents</h1>
      <AgentFilters agents={agents} roles={roles} />
    </main>
  );
}
