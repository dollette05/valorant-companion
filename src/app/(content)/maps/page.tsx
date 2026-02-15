import { getMaps } from '@/lib/valorant-content';
import { MapItem } from '@/lib/types';
import MapFilters from '@/components/MapFilters';

export default async function MapsPage() {
  const maps: MapItem[] = await getMaps();

  return (
    <main className="container mx-auto p-4 md:p-8 lg:p-12">
      <h1 className="text-4xl font-bold mb-8 text-white">Maps</h1>
      <MapFilters maps={maps} />
    </main>
  );
}
