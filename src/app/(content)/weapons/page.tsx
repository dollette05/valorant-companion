import { getWeapons } from '@/lib/valorant-content';
import { Weapon } from '@/lib/types';
import WeaponFilters from '@/components/WeaponFilters';

export default async function WeaponsPage() {
  const weapons: Weapon[] = await getWeapons();

  // Extract unique categories and ensure 'All' is the first option
  const categories = [
    'All',
    ...Array.from(new Set(
      weapons.map(weapon => weapon.category).filter((category): category is string => category !== undefined)
    )).sort()
  ];

  return (
    <main className="container mx-auto p-4 md:p-8 lg:p-12">
      <h1 className="text-4xl font-bold mb-8 text-white">Weapons</h1>
      <WeaponFilters weapons={weapons} categories={categories} />
    </main>
  );
}
