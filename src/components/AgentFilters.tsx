'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Agent } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';

interface AgentFiltersProps {
  agents: Agent[];
  roles: string[];
}

export default function AgentFilters({ agents, roles }: AgentFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { favorites, toggleFavorite } = useAppStore();


  const filteredAgents = useMemo(() => {
    return agents.filter((agent) => {
      const matchesSearch = agent.displayName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesRole =
        selectedRole === 'All' || agent.role?.displayName === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [agents, searchTerm, selectedRole]);

  const handleAgentClick = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsDialogOpen(true);
  };

  const getAbilitySlot = (slot: string) => {
    switch (slot) {
      case 'Ability1':
        return 'Q';
      case 'Ability2':
        return 'E';
      case 'Grenade':
        return 'C';
      case 'Ultimate':
        return 'X';
      case 'Passive':
        return 'Passive';
      default:
        return '';
    }
  };

  const roleBadgeClass = (roleName: string) => {
    switch (roleName) {
      case 'Duelist':
        return 'bg-red-600';
      case 'Controller':
        return 'bg-blue-600';
      case 'Initiator':
        return 'bg-yellow-600';
      case 'Sentinel':
        return 'bg-green-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search agents..."
          className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500 flex-grow"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      {/* Grid */}
      {filteredAgents.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">
          No agents match your filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAgents.map((agent) => {
            const isFavorited = !!favorites.agents[agent.uuid];

            return (
              <div
                key={agent.uuid}
                className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-200 cursor-pointer h-full flex flex-col"
                onClick={() => handleAgentClick(agent)}
              >
                <div className="relative h-60 w-full">
                  <Image
                    src={agent.displayIcon ?? ''}
                    alt={agent.displayName}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'contain' }}
                    className="p-4"
                  />
                </div>

                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-white mb-2">
                      {agent.displayName}
                    </h2>

                    {agent.role?.displayName && (
                      <span
                        className={`inline-block px-3 py-1 text-sm font-medium rounded-full text-white ${roleBadgeClass(
                          agent.role.displayName
                        )}`}
                      >
                        {agent.role.displayName}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite('agents', agent.uuid);
                    }}
                    className={`mt-4 w-full font-bold py-2 px-4 rounded-md transition-colors duration-200 ${
                      isFavorited
                        ? 'bg-yellow-500 hover:bg-yellow-600'
                        : 'bg-red-700 hover:bg-red-800'
                    } text-white`}
                  >
                    {isFavorited ? 'Favorited' : 'Favorite'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className=" w-[95vw] max-w-5xl md:max-w-6xl max-h-[90vh] overflow-hidden bg-gray-900 text-white border border-gray-700 p-6">
          <DialogHeader>
            <VisuallyHidden.Root>
              <DialogTitle>{selectedAgent?.displayName}</DialogTitle>
            </VisuallyHidden.Root>
          </DialogHeader>
          {selectedAgent && (
            <>
              {/* Scroll area for content (top + abilities) */}
              <div className="overflow-y-auto max-h-[80vh] p-6 pr-4">
                {/* Top section: LEFT portrait+name | RIGHT description+role */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                  {/* LEFT */}
                  <div className="flex flex-col items-center">
                    <div className="relative w-full max-w-sm h-[420px] bg-gray-950 rounded-2xl overflow-hidden border border-gray-700">
                      <Image
                        src={
                          selectedAgent.fullPortraitV2 ||
                          selectedAgent.displayIcon ||
                          ''
                        }
                        alt={selectedAgent.displayName}
                        fill
                        className="object-contain p-6"
                        priority
                      />
                    </div>

                    <h3 className="mt-6 text-5xl font-extrabold text-white">
                      {selectedAgent.displayName}
                    </h3>
                  </div>

                  {/* RIGHT */}
                  <div className="flex flex-col items-start">
                    <p className="text-gray-200 text-lg leading-relaxed text-justify">
                      {selectedAgent.description}
                    </p>

                    {selectedAgent.role?.displayName && (
                      <span
                        className={`mt-6 inline-flex items-center px-5 py-2 rounded-full font-semibold text-white ${roleBadgeClass(
                          selectedAgent.role.displayName
                        )}`}
                      >
                        {selectedAgent.role.displayName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Abilities full width */}
                <div className="w-full pt-10">
                  <h4 className="text-2xl font-semibold text-white mb-4">
                    Abilities
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                    {selectedAgent.abilities.map((ability, index) =>
                      ability.displayName ? (
                        <div
                          key={index}
                          className="flex items-start gap-4 w-full bg-gray-800 border border-gray-700 rounded-xl p-4"
                        >
                          <div className="flex-shrink-0 w-14 h-14 relative">
                            {ability.displayIcon ? (
                              <Image
                                src={ability.displayIcon}
                                alt={ability.displayName}
                                fill
                                className="object-contain bg-gray-700 rounded-md p-2"
                              />
                            ) : (
                              <div className="w-14 h-14 bg-gray-700 rounded-md flex items-center justify-center text-gray-400 text-xs">
                                No Icon
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="text-base font-semibold text-white">
                              {getAbilitySlot(ability.slot)} -{' '}
                              {ability.displayName}
                            </p>
                            <p className="text-sm text-gray-400 mt-1 line-clamp-3">
                              {ability.description}
                            </p>
                          </div>
                        </div>
                      ) : null
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 flex justify-end bg-gray-900 border-t border-gray-700">
                <Button
                  onClick={() => setIsDialogOpen(false)}
                  variant="outline"
                  className="bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
