'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Weapon } from '@/lib/types';
import { useAppStore } from '@/store/useAppStore'; // Using the updated minimal store

interface WeaponFiltersProps {
  weapons: Weapon[];
  categories: string[];
}

// Helper to clean category labels
const cleanCategoryLabel = (category: string) => {
  const parts = category.split('::');
  return parts.length > 1 ? parts[1] : parts[0]; // If "::" is not present, use the whole string
};

export default function WeaponFilters({ weapons, categories }: WeaponFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { weaponCompare, addCompareWeapon, clearCompare } = useAppStore(); // Use minimal store actions

  const filteredWeapons = useMemo(() => {
    return weapons.filter(weapon => {
      const matchesSearch = weapon.displayName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || weapon.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [weapons, searchTerm, selectedCategory]);

  return (
    <div>
      {/* Sticky Compare Bar */}
      {weaponCompare.length > 0 && (
        <div className="sticky top-0 z-10 bg-gray-900 p-3 shadow-lg flex justify-center items-center gap-4 border-b border-gray-700">
          <span className="text-white text-lg font-medium">Selected for Compare: {weaponCompare.length}/2</span>
          {weaponCompare.length === 2 && (
            <Link href="/weapons/compare" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200">
              Compare Weapons
            </Link>
          )}
          <button
            onClick={clearCompare}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200"
          >
            Clear
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 mb-8 mt-4">
        <input
          type="text"
          placeholder="Search weapons..."
          className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500 flex-grow"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="p-3 border border-gray-700 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>{cleanCategoryLabel(category)}</option>
          ))}
        </select>
      </div>

      <p className="text-gray-400 mb-4">{filteredWeapons.length} weapons found.</p>

      {filteredWeapons.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">No weapons match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredWeapons.map(weapon => {
            const isCompared = weaponCompare.includes(weapon.uuid);
            const canAddMore = weaponCompare.length < 2;

            return (
              <div key={weapon.uuid} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col h-full">
                <div className="relative h-48 w-full flex items-center justify-center bg-gray-700">
                  {weapon.displayIcon ? (
                    <Image
                      src={weapon.displayIcon}
                      alt={weapon.displayName}
                      fill={true}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: 'contain' }}
                      className="p-4"
                    />
                  ) : (
                    <div className="text-gray-500 text-center">No Image</div>
                  )}
                </div>
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <h2 className="text-xl font-semibold text-white mb-2">{weapon.displayName}</h2>
                  <span className="inline-block bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
                    {cleanCategoryLabel(weapon.category)}
                  </span>
                  <button
                    onClick={() => addCompareWeapon(weapon.uuid)}
                    disabled={!isCompared && !canAddMore}
                    className={`w-full font-bold py-2 px-4 rounded-md transition-colors duration-200
                      ${isCompared ? 'bg-red-700 hover:bg-red-800' : 'bg-indigo-600 hover:bg-indigo-700'}
                      ${!isCompared && !canAddMore ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    {isCompared ? 'Remove from Compare' : 'Add to Compare'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
