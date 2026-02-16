'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import { Agent, MapItem } from '@/lib/types'; // Import Agent and MapItem types

interface LatestUpdatesProps {
  newestAgent: Agent | null;
  maps: MapItem[];
}

// Mock Data
const mockPatchNotes = {
  title: 'VALORANT Patch Notes 12.01',
  date: 'January 25, 2026',
  highlights: [
    'Agent Balance Changes: Jett nerfs, Cypher buffs.',
    'Weapon Updates: Phantom recoil adjusted.',
    'Map Reworks: Split minor changes.',
    'Bug Fixes: Various quality of life improvements.',
  ],
  link: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-12-01/',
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

export default function LatestUpdates({ newestAgent, maps }: LatestUpdatesProps) {
  const [isMapDetailDialogOpen, setIsMapDetailDialogOpen] = useState(false);
  const [selectedMap, setSelectedMap] = useState<MapItem | null>(null);

  const handleMapClick = (map: MapItem) => {
    setSelectedMap(map);
    setIsMapDetailDialogOpen(true);
  };

  const currentMapRotationMaps = maps.filter(map => map.coordinates); // Filter for maps with coordinates, typically competitive maps

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Latest VALORANT Updates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Patch Notes */}
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold text-white mb-2">
                VALORANT Patch Notes
              </h3>
              <p className="text-red-500 font-bold mb-4">12.01</p>
              <p className="text-gray-400 text-sm">
                Catch up on the latest changes and improvements to VALORANT.
              </p>
            </div>
            <div className="p-6 bg-gray-900 border-t border-gray-700">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold">
                    Read More
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-gray-900 text-white border border-gray-700">
                  <DialogHeader>
                    <DialogTitle>{mockPatchNotes.title}</DialogTitle>
                    <DialogDescription>
                      Published: {mockPatchNotes.date}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <h4 className="text-lg font-semibold mb-2">Highlights:</h4>
                    <ul className="list-disc list-inside text-gray-300">
                      {mockPatchNotes.highlights.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                    {mockPatchNotes.link && (
                      <a
                        href={mockPatchNotes.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-500 hover:text-red-400 mt-4 inline-block"
                      >
                        Official Patch Notes
                      </a>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Card 2: Newest Agent */}
          {newestAgent && (
            <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-white mb-2">
                  Newest Agent
                </h3>
                <p className="text-red-500 font-bold text-2xl mb-2">
                  {newestAgent.displayName}
                </p>
                {newestAgent.role?.displayName && (
                  <span className="inline-block px-3 py-1 text-sm font-medium rounded-full text-white bg-blue-600">
                    {newestAgent.role.displayName}
                  </span>
                )}
              </div>
              <div className="p-6 bg-gray-900 border-t border-gray-700">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold">
                      Read More
                    </Button>
                  </DialogTrigger>
                  <DialogContent className=" w-[95vw] max-w-xl max-h-[90vh] overflow-hidden bg-gray-900 text-white border border-gray-700 p-6">
                    <DialogHeader>
                      <DialogTitle>{newestAgent.displayName}</DialogTitle>
                      {newestAgent.role?.displayName && (
                        <DialogDescription>
                          Role: {newestAgent.role.displayName}
                        </DialogDescription>
                      )}
                    </DialogHeader>
                    <div className="overflow-y-auto max-h-[70vh] py-4 pr-4">
                      {newestAgent.fullPortraitV2 && (
                        <div className="relative w-full h-64 mb-4">
                          <Image
                            src={newestAgent.fullPortraitV2}
                            alt={newestAgent.displayName}
                            fill
                            className="object-contain"
                          />
                        </div>
                      )}
                      <p className="text-gray-200 text-base leading-relaxed text-justify mb-4">
                        {newestAgent.description}
                      </p>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        Abilities
                      </h4>
                      <div className="grid grid-cols-1 gap-4">
                        {newestAgent.abilities.map((ability, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-4 bg-gray-800 border border-gray-700 rounded-xl p-4"
                          >
                            {ability.displayIcon && (
                              <div className="flex-shrink-0 w-12 h-12 relative">
                                <Image
                                  src={ability.displayIcon}
                                  alt={ability.displayName}
                                  fill
                                  className="object-contain bg-gray-700 rounded-md p-1"
                                />
                              </div>
                            )}
                            <div>
                              <p className="text-base font-semibold text-white">
                                {getAbilitySlot(ability.slot)} -{' '}
                                {ability.displayName}
                              </p>
                              <p className="text-sm text-gray-400 mt-1">
                                {ability.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          )}
          {!newestAgent && (
            <div className="bg-gray-800 rounded-lg shadow-lg p-6 text-center text-gray-400 flex items-center justify-center">
              Newest agent data not available.
            </div>
          )}

          {/* Card 3: Map Rotation */}
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold text-white mb-2">
                Map Rotation
              </h3>
              <p className="text-gray-400 text-sm">
                Explore the current competitive map pool.
              </p>
            </div>
            <div className="p-6 bg-gray-900 border-t border-gray-700">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold">
                    Read More
                  </Button>
                </DialogTrigger>
                <DialogContent className=" w-[95vw] max-w-4xl max-h-[90vh] overflow-hidden bg-gray-900 text-white border border-gray-700 p-6">
                  <DialogHeader>
                    <DialogTitle>Current Map Rotation</DialogTitle>
                    <DialogDescription>
                      Click on a map to see more details.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-4 overflow-y-auto">
                    {currentMapRotationMaps.map((map) => (
                      <div
                        key={map.uuid}
                        className="relative w-full aspect-video bg-gray-700 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200"
                        onClick={() => handleMapClick(map)}
                      >
                        <Image
                          src={map.splash || map.displayIcon || '/default-map.png'} // Fallback to displayIcon or default
                          alt={map.displayName}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          style={{ objectFit: 'cover' }}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white text-lg font-bold p-2 text-center">
                          {map.displayName}
                        </div>
                      </div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      {/* Nested Map Detail Dialog */}
      {selectedMap && (
        <Dialog open={isMapDetailDialogOpen} onOpenChange={setIsMapDetailDialogOpen}>
          <DialogContent className=" w-[95vw] max-w-xl max-h-[90vh] overflow-hidden bg-gray-900 text-white border border-gray-700 p-6">
            <DialogHeader>
              <DialogTitle>{selectedMap.displayName}</DialogTitle>
              {selectedMap.narrativeDescription && (
                <DialogDescription>{selectedMap.narrativeDescription}</DialogDescription>
              )}
            </DialogHeader>
            <div className="overflow-y-auto max-h-[70vh] py-4 pr-4">
              {selectedMap.splash && (
                <div className="relative w-full aspect-video mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={selectedMap.splash}
                    alt={selectedMap.displayName}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              {selectedMap.tacticalDescription && (
                <p className="text-gray-300 text-sm mb-4">{selectedMap.tacticalDescription}</p>
              )}
              {selectedMap.callouts && selectedMap.callouts.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Callouts</h4>
                  <ul className="list-disc list-inside text-gray-300 grid grid-cols-2 gap-x-4">
                    {selectedMap.callouts.map((callout, index) => (
                      <li key={index}>
                        {callout.regionName || callout.superRegionName}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
