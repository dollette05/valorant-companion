'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { Weapon } from '@/lib/types';
import { getWeapons } from '@/lib/valorant-content';

// Helper to clean category labels
const cleanCategoryLabel = (category: string | undefined) => {
  if (!category) return 'N/A';
  const parts = category.split('::');
  return parts.length > 1 ? parts[1] : parts[0];
};

// Helper to compare two numbers (valueA vs valueB) and return Tailwind CSS background classes
// Higher value is considered better (e.g., Fire Rate)
const bgClassHigherIsBetter = (
  valueA: number | undefined | null,
  valueB: number | undefined | null
) => {
  if (valueA === undefined || valueA === null || valueB === undefined || valueB === null) {
    return 'bg-gray-700'; // Neutral background if data is missing
  }
  if (valueA > valueB) {
    return 'bg-green-500/20'; // Better
  } else if (valueA < valueB) {
    return 'bg-red-500/20'; // Worse
  }
  return 'bg-gray-700'; // Equal
};

// Helper to compare two numbers (valueA vs valueB) and return Tailwind CSS background classes
// Lower value is considered better (e.g., Reload Time)
const bgClassLowerIsBetter = (
  valueA: number | undefined | null,
  valueB: number | undefined | null
) => {
  if (valueA === undefined || valueA === null || valueB === undefined || valueB === null) {
    return 'bg-gray-700'; // Neutral background if data is missing
  }
  if (valueA < valueB) {
    return 'bg-green-500/20'; // Better
  } else if (valueA > valueB) {
    return 'bg-red-500/20'; // Worse
  }
  return 'bg-gray-700'; // Equal
};

// Helper to compare two numbers (valueA vs valueB) and return Tailwind CSS classes and arrow indicators
// Higher value is considered better (e.g., Fire Rate)
const compareClassHigherIsBetter = (
  valueA: number | undefined | null,
  valueB: number | undefined | null
) => {
  const classNames = {
    classA: 'text-gray-300',
    classB: 'text-gray-300',
    arrowA: '',
    arrowB: '',
  };

  if (valueA === undefined || valueA === null || valueB === undefined || valueB === null) {
    return classNames;
  }

  if (valueA > valueB) {
    classNames.classA = 'text-green-400';
    classNames.classB = 'text-red-400';
    classNames.arrowA = '▲';
    classNames.arrowB = '▼';
  } else if (valueA < valueB) {
    classNames.classA = 'text-red-400';
    classNames.classB = 'text-green-400';
    classNames.arrowA = '▼';
    classNames.arrowB = '▲';
  } else {
    // Equal
    classNames.classA = 'text-gray-400';
    classNames.classB = 'text-gray-400';
  }
  return classNames;
};

// Helper to compare two numbers (valueA vs valueB) and return Tailwind CSS classes and arrow indicators
// Lower value is considered better (e.g., Reload Time)
const compareClassLowerIsBetter = (
  valueA: number | undefined | null,
  valueB: number | undefined | null
) => {
  const classNames = {
    classA: 'text-gray-300',
    classB: 'text-gray-300',
    arrowA: '',
    arrowB: '',
  };

  if (valueA === undefined || valueA === null || valueB === undefined || valueB === null) {
    return classNames;
  }

  if (valueA < valueB) {
    classNames.classA = 'text-green-400';
    classNames.classB = 'text-red-400';
    classNames.arrowA = '▲';
    classNames.arrowB = '▼';
  } else if (valueA > valueB) {
    classNames.classA = 'text-red-400';
    classNames.classB = 'text-green-400';
    classNames.arrowA = '▼';
    classNames.arrowB = '▲';
  } else {
    // Equal
    classNames.classA = 'text-gray-400';
    classNames.classB = 'text-gray-400';
  }
  return classNames;
};


export default function WeaponComparePage() {
  const { weaponCompare, clearCompare } = useAppStore();
  const [allWeapons, setAllWeapons] = useState<Weapon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllWeapons = async () => {
      try {
        setLoading(true);
        const fetchedWeapons = await getWeapons();
        setAllWeapons(fetchedWeapons);
      } catch (err) {
        console.error("Failed to fetch all weapons for comparison:", err);
        setError("Failed to load weapon data for comparison.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllWeapons();
  }, []);

  const weaponsToCompare = useMemo(() => {
    if (allWeapons.length === 0 || weaponCompare.length === 0) {
      return [];
    }
    return weaponCompare
      .map((uuid) => allWeapons.find((weapon) => weapon.uuid === uuid))
      .filter((weapon): weapon is Weapon => weapon !== undefined);
  }, [allWeapons, weaponCompare]);


  // Display states for < 2 weapons
  if (weaponCompare.length < 2) {
    return (
      <main className="container mx-auto p-4 md:p-8 lg:p-12 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Weapon Comparison</h1>
        <p className="text-xl mb-6">
          {weaponCompare.length === 0
            ? 'No weapons selected for comparison.'
            : 'Please select one more weapon to compare.'}
        </p>
        <Link href="/weapons" className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200">
          {weaponCompare.length === 0 ? 'Go to Weapons' : 'Select More Weapons'}
        </Link>
        {weaponCompare.length === 1 && (
             <div className="mt-8">
              <h2 className="text-2xl font-semibold mb-4">Currently Selected:</h2>
              <div className="flex justify-center">
                {/* Display the single selected weapon */}
                {weaponsToCompare[0] && (
                    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col h-full w-80">
                        <div className="relative h-48 w-full flex items-center justify-center bg-gray-700">
                            {weaponsToCompare[0].displayIcon ? (
                                <Image
                                src={weaponsToCompare[0].displayIcon}
                                alt={weaponsToCompare[0].displayName}
                                fill={true}
                                sizes="320px"
                                style={{ objectFit: 'contain' }}
                                className="p-4"
                                />
                            ) : (
                                <div className="text-gray-500 text-center">No Image</div>
                            )}
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl font-semibold text-white mb-2">{weaponsToCompare[0].displayName}</h3>
                            <span className="inline-block bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded-full">
                                {cleanCategoryLabel(weaponsToCompare[0].category)}
                            </span>
                        </div>
                    </div>
                )}
              </div>
            </div>
        )}
      </main>
    );
  }

  // Loading and Error states for fetching allWeapons
  if (loading) {
    return (
      <main className="container mx-auto p-4 md:p-8 lg:p-12 text-center text-white">
        <h1 className="text-4xl font-bold mb-8">Loading Weapons...</h1>
        <p className="text-xl">Please wait while we fetch the weapon details.</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container mx-auto p-4 md:p-8 lg:p-12 text-center text-white">
        <h1 className="text-4xl font-bold mb-8 text-red-500">Error</h1>
        <p className="text-xl text-red-300">{error}</p>
        <Link href="/weapons" className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 mt-6 inline-block">
          Back to Weapons
        </Link>
      </main>
    );
  }

  // Ensure we have exactly two weapons found for comparison
  if (weaponsToCompare.length !== 2) {
    // This case handles scenarios where selected UUIDs are not found in allWeapons
    return (
      <main className="container mx-auto p-4 md:p-8 lg:p-12 text-center text-white">
        <h1 className="text-4xl font-bold mb-8">Comparison Error</h1>
        <p className="text-xl mb-6">Could not find one or both selected weapons. Please re-select.</p>
        <button
          onClick={clearCompare}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200"
        >
          Clear Selection
        </button>
        <Link href="/weapons" className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 ml-4">
          Back to Weapons
        </Link>
      </main>
    );
  }

  const [weapon1, weapon2] = weaponsToCompare;

  return (
    <main className="container mx-auto p-4 md:p-8 lg:p-12 text-white">
      <h1 className="text-4xl font-bold text-center mb-8">Weapon Comparison</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"> {/* Added items-start to align tops */}
        {/* Weapon 1 Card */}
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center h-full">
          <h2 className="text-3xl font-semibold text-red-500 mb-4">{weapon1.displayName}</h2>
          <div className="relative h-60 w-full max-w-sm flex items-center justify-center bg-gray-700 rounded-md mb-6">
            {weapon1.displayIcon ? (
              <Image
                src={weapon1.displayIcon}
                alt={weapon1.displayName}
                fill={true}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'contain' }}
                className="p-4"
              />
            ) : (
              <div className="text-gray-500 text-center">No Image</div>
            )}
          </div>
          <span className="inline-block bg-blue-600 text-white text-lg font-medium px-4 py-2 rounded-full mb-4">
            {cleanCategoryLabel(weapon1.category)}
          </span>

          <div className="text-left w-full mt-4 space-y-2">
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassHigherIsBetter(weapon1.fireRate, weapon2.fireRate)}`}>
              <strong className="text-white">Fire Rate:</strong> <span className={compareClassHigherIsBetter(weapon1.fireRate, weapon2.fireRate).classA}>{weapon1.fireRate !== undefined && weapon1.fireRate !== null ? weapon1.fireRate.toFixed(2) : '—'} {compareClassHigherIsBetter(weapon1.fireRate, weapon2.fireRate).arrowA}</span>
            </p>
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassHigherIsBetter(weapon1.magazineSize, weapon2.magazineSize)}`}>
              <strong className="text-white">Magazine Size:</strong> <span className={compareClassHigherIsBetter(weapon1.magazineSize, weapon2.magazineSize).classA}>{weapon1.magazineSize !== undefined && weapon1.magazineSize !== null ? weapon1.magazineSize : '—'} {compareClassHigherIsBetter(weapon1.magazineSize, weapon2.magazineSize).arrowA}</span>
            </p>
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassLowerIsBetter(weapon1.reloadTimeSeconds, weapon2.reloadTimeSeconds)}`}>
              <strong className="text-white">Reload Time:</strong> <span className={compareClassLowerIsBetter(weapon1.reloadTimeSeconds, weapon2.reloadTimeSeconds).classA}>{weapon1.reloadTimeSeconds !== undefined && weapon1.reloadTimeSeconds !== null ? weapon1.reloadTimeSeconds.toFixed(2) + 's' : '—'} {compareClassLowerIsBetter(weapon1.reloadTimeSeconds, weapon2.reloadTimeSeconds).arrowA}</span>
            </p>
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassHigherIsBetter(weapon1.firstBulletAccuracy, weapon2.firstBulletAccuracy)}`}>
              <strong className="text-white">First Bullet Accuracy:</strong> <span className={compareClassHigherIsBetter(weapon1.firstBulletAccuracy, weapon2.firstBulletAccuracy).classA}>{weapon1.firstBulletAccuracy !== undefined && weapon1.firstBulletAccuracy !== null ? (weapon1.firstBulletAccuracy * 100).toFixed(0) + '%' : '—'} {compareClassHigherIsBetter(weapon1.firstBulletAccuracy, weapon2.firstBulletAccuracy).arrowA}</span>
            </p>
          </div>
        </div>

        {/* Weapon 2 Card */}
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center h-full">
          <h2 className="text-3xl font-semibold text-red-500 mb-4">{weapon2.displayName}</h2>
          <div className="relative h-60 w-full max-w-sm flex items-center justify-center bg-gray-700 rounded-md mb-6">
            {weapon2.displayIcon ? (
              <Image
                src={weapon2.displayIcon}
                alt={weapon2.displayName}
                fill={true}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'contain' }}
                className="p-4"
              />
            ) : (
              <div className="text-gray-500 text-center">No Image</div>
            )}
          </div>
          <span className="inline-block bg-blue-600 text-white text-lg font-medium px-4 py-2 rounded-full mb-4">
            {cleanCategoryLabel(weapon2.category)}
          </span>

          <div className="text-left w-full mt-4 space-y-2">
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassHigherIsBetter(weapon2.fireRate, weapon1.fireRate)}`}>
              <strong className="text-white">Fire Rate:</strong> <span className={compareClassHigherIsBetter(weapon2.fireRate, weapon1.fireRate).classA}>{weapon2.fireRate !== undefined && weapon2.fireRate !== null ? weapon2.fireRate.toFixed(2) : '—'} {compareClassHigherIsBetter(weapon2.fireRate, weapon1.fireRate).arrowA}</span>
            </p>
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassHigherIsBetter(weapon2.magazineSize, weapon1.magazineSize)}`}>
              <strong className="text-white">Magazine Size:</strong> <span className={compareClassHigherIsBetter(weapon2.magazineSize, weapon1.magazineSize).classA}>{weapon2.magazineSize !== undefined && weapon2.magazineSize !== null ? weapon2.magazineSize : '—'} {compareClassHigherIsBetter(weapon2.magazineSize, weapon1.magazineSize).arrowA}</span>
            </p>
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassLowerIsBetter(weapon2.reloadTimeSeconds, weapon1.reloadTimeSeconds)}`}>
              <strong className="text-white">Reload Time:</strong> <span className={compareClassLowerIsBetter(weapon2.reloadTimeSeconds, weapon1.reloadTimeSeconds).classA}>{weapon2.reloadTimeSeconds !== undefined && weapon2.reloadTimeSeconds !== null ? weapon2.reloadTimeSeconds.toFixed(2) + 's' : '—'} {compareClassLowerIsBetter(weapon2.reloadTimeSeconds, weapon1.reloadTimeSeconds).arrowA}</span>
            </p>
            <p className={`flex justify-between items-center py-1 px-2 rounded-md ${bgClassHigherIsBetter(weapon2.firstBulletAccuracy, weapon1.firstBulletAccuracy)}`}>
              <strong className="text-white">First Bullet Accuracy:</strong> <span className={compareClassHigherIsBetter(weapon2.firstBulletAccuracy, weapon1.firstBulletAccuracy).classA}>{weapon2.firstBulletAccuracy !== undefined && weapon2.firstBulletAccuracy !== null ? (weapon2.firstBulletAccuracy * 100).toFixed(0) + '%' : '—'} {compareClassHigherIsBetter(weapon2.firstBulletAccuracy, weapon1.firstBulletAccuracy).arrowA}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mt-10">
        <button
          onClick={clearCompare}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-md transition-colors duration-200 mr-4"
        >
          Clear Comparison
        </button>
        <Link href="/weapons" className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-md transition-colors duration-200">
          Back to Weapons
        </Link>
      </div>
    </main>
  );
}