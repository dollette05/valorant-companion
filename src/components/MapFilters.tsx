'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { MapItem } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { buildMapOverrides, MapOverride } from '@/lib/map-overrides';

interface MapFiltersProps {
  maps: MapItem[];
}

const MAP_MODES = [
  'All',
  'Unrated Match',
  'Competitive Match',
  'Swift Play',
  'Spike Rush',
  'Deathmatch',
  'Escalation',
  'Team Deathmatch',
  'Skirmish',
];

export default function MapFilters({ maps }: MapFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMode, setSelectedMode] = useState('All'); // Changed from selectedCategory
  const [selectedMap, setSelectedMap] = useState<MapItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const mapOverrides = useMemo(() => buildMapOverrides(maps), [maps]);

  const EXCLUDED_MAPS = ["The Range", "Basic Training"];

  const filteredMaps = useMemo(() => {
    return maps.filter((map) => {
      // Hard remove excluded maps
      if (EXCLUDED_MAPS.includes(map.displayName)) return false;

      const mapModes = mapOverrides[map.uuid]?.modes || [];
      const matchesSearch = map.displayName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesMode =
        selectedMode === "All" || mapModes.includes(selectedMode);

      return matchesSearch && matchesMode;
    });
  }, [maps, searchTerm, selectedMode, mapOverrides]);

  const handleMapClick = (map: MapItem) => {
    setSelectedMap(map);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedMap(null); // Clear selected map on close
  };

  // Helper to derive sites from tacticalDescription
  const deriveSites = (description: string | undefined) => {
    if (!description) return '—';
    const sites = [];
    if (description.toLowerCase().includes('a site')) sites.push('A Site');
    if (description.toLowerCase().includes('b site')) sites.push('B Site');
    if (description.toLowerCase().includes('c site')) sites.push('C Site'); // For maps like Haven
    return sites.length > 0 ? sites.join(', ') : '—';
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search maps..."
          className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500 flex-grow"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
          value={selectedMode} // Changed from selectedCategory
          onChange={(e) => setSelectedMode(e.target.value)} // Changed from setSelectedCategory
        >
          {MAP_MODES.map(mode => (
            <option key={mode} value={mode}>{mode}</option>
          ))}
        </select>
      </div>

      <p className="text-gray-400 mb-4">{filteredMaps.length} maps found.</p>

      {filteredMaps.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">No maps match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMaps.map(map => {
            const mapModes = mapOverrides[map.uuid]?.modes || []; // Get modes for badge
            return (
              <div
                key={map.uuid}
                className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-200 cursor-pointer"
                onClick={() => handleMapClick(map)}
              >
                <div className="relative h-60 w-full">
                  {map.splash ? (
                    <Image
                      src={map.splash}
                      alt={map.displayName}
                      fill={true}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: 'cover' }}
                      className="p-4"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full bg-gray-700 text-gray-400 text-center">
                      No Splash Image
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h2 className="text-xl font-semibold text-white mb-2">{map.displayName}</h2>
                  {map.coordinates && (
                    <p className="text-gray-400 text-sm">{map.coordinates}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Map Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[800px] bg-gray-900 text-white border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-red-500">
              {selectedMap?.displayName}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Details for {selectedMap?.displayName}
            </DialogDescription>
          </DialogHeader>
          {selectedMap && (() => {
            const currentMapOverride = mapOverrides[selectedMap.uuid];
            return (
              <div className="grid gap-4 py-4">
                <div className="relative h-64 w-full rounded-lg overflow-hidden">
                  {selectedMap.splash ? (
                    <Image
                      src={selectedMap.splash}
                      alt={selectedMap.displayName}
                      fill={true}
                      sizes="100vw"
                      style={{ objectFit: 'cover' }}
                      className="rounded-lg"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full bg-gray-700 text-gray-400 text-center text-xl">
                      No Splash Image
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-lg text-gray-300 mb-2">
                    <strong className="text-white">Setting:</strong>{' '}
                    {currentMapOverride?.country || selectedMap.narrativeDescription || selectedMap.tacticalDescription || 'Setting: Not provided by API'}
                  </p>
                  <p className="text-lg text-gray-300 mb-2">
                    <strong className="text-white">Coordinates:</strong>{' '}
                    {selectedMap.coordinates || '—'}
                  </p>
                  <p className="text-lg text-gray-300 mb-2">
                    <strong className="text-white">Sites:</strong>{' '}
                    {currentMapOverride?.sites || deriveSites(selectedMap.tacticalDescription)}
                  </p>
                  <p className="text-lg text-gray-300 mb-2">
                    <strong className="text-white">Typical Modes:</strong>{' '}
                    {currentMapOverride?.modes?.join(', ') || 'Mode availability not provided by Valorant-API (manual mapping optional).'}
                  </p>
                  {currentMapOverride?.description && (
                    <p className="text-lg text-gray-300 mb-2">
                      <strong className="text-white">Notes:</strong>{' '}
                      {currentMapOverride.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })()}
          <div className="flex justify-end pt-4">
            <button
              onClick={handleCloseDialog}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200"
            >
              Close
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
