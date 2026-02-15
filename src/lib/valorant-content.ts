import type {
  Agent,
  ApiItemResponse,
  ApiListResponse,
  MapItem,
  Weapon,
} from './types';

const VALORANT_API_BASE = 'https://valorant-api.com/v1';

async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    next: { revalidate: 86400 }, // Revalidate every 24 hours
  });

  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.');
    // Attach extra info to the error object.
    // @ts-expect-error - we are adding custom properties to the error object
    error.info = await res.json();
    // @ts-expect-error - we are adding custom properties to the error object
    error.status = res.status;
    throw error;
  }

  return res.json();
}

export async function getAgents(): Promise<Agent[]> {
  const res = await fetcher<ApiListResponse<Agent>>(`${VALORANT_API_BASE}/agents?isPlayableCharacter=true`);
  return res.data;
}

export async function getAgent(uuid: string): Promise<Agent | null> {
  try {
    const res = await fetcher<ApiItemResponse<Agent>>(`${VALORANT_API_BASE}/agents/${uuid}`);
    return res.data;
  } catch (error: any) {
    if (error.status === 404) {
      console.warn(`Agent with UUID ${uuid} not found. Skipping.`);
      return null;
    }
    throw error; // Re-throw other errors
  }
}

export async function getMaps(): Promise<MapItem[]> {
  const res = await fetcher<ApiListResponse<any>>(`${VALORANT_API_BASE}/maps`);
  return res.data.map((map: any) => ({
    uuid: map.uuid,
    displayName: map.displayName,
    splash: map.splash,
    coordinates: map.coordinates || null,
    narrativeDescription: map.narrativeDescription || undefined,
    tacticalDescription: map.tacticalDescription || undefined,
    mapUrl: map.mapUrl || undefined,
    callouts: map.callouts || null,
  }));
}

export async function getWeapons(): Promise<Weapon[]> {
  const res = await fetcher<ApiListResponse<any>>(`${VALORANT_API_BASE}/weapons`);
  return res.data.map((weapon: any) => ({
    uuid: weapon.uuid,
    displayName: weapon.displayName,
    category: weapon.shopData?.categoryText || 'Other', // Default to 'Other' if not available
    displayIcon: weapon.displayIcon,
    fireRate: weapon.weaponStats?.fireRate,
    magazineSize: weapon.weaponStats?.magazineSize,
    reloadTimeSeconds: weapon.weaponStats?.reloadTimeSeconds,
    firstBulletAccuracy: weapon.weaponStats?.firstBulletAccuracy,
  }));
}
