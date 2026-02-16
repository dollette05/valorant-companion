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

export async function getNewestAgent(): Promise<Agent | null> {
  const agents = await getAgents();

  if (!agents || agents.length === 0) return null;

  let latestAgent: Agent | null = null;
  let latestReleaseDate: Date | null = null;

  for (const agent of agents) {
    // Prioritize releaseDate if it's a valid, non-default date
    if (agent.releaseDate && agent.releaseDate !== '1970-01-01T00:00:00Z') {
      const currentAgentReleaseDate = new Date(agent.releaseDate);
      if (!isNaN(currentAgentReleaseDate.getTime())) { // Check for valid date
        if (!latestReleaseDate || currentAgentReleaseDate > latestReleaseDate) {
          latestReleaseDate = currentAgentReleaseDate;
          latestAgent = agent;
        }
      }
    }
  }

  if (!latestAgent && agents.length > 0) {
    console.warn("Could not determine newest agent reliably from releaseDate. Falling back to the agent with the highest UUID.");
    // Fallback: If releaseDate is unreliable for all, pick the agent with the highest UUID
    // This is a heuristic, as higher UUIDs often correlate with newer content.
    return agents.reduce((prev, current) => {
        if (!prev || !prev.uuid || !current.uuid) return current; // Handle null/undefined UUIDs
        return prev.uuid > current.uuid ? prev : current;
    }, null as Agent | null);
  }

  return latestAgent;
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
