import { ReactNode } from "react";

export type ApiListResponse<T> = {
  status: number;
  data: T[];
};

export type ApiItemResponse<T> = {
  status: number;
  data: T;
};

export type Role = {
  displayName: string;
};

export type Ability = {
  slot: string;
  description: string;
  displayName: string;
  displayIcon: string | null; // Added displayIcon for abilities
};

export type Agent = {
  uuid: string;
  displayName: string;
  description: string; // Added description
  role: Role | null;
  abilities: Ability[];
  displayIcon: string;
  fullPortraitV2: string | null; // Added for detail page, can be null
};

export type Location = {
  x: number;
  y: number;
};

export type Callout = {
  regionName: string;
  superRegionName: string;
  location: Location;
};

export type MapItem = {
  uuid: string;
  displayName: string;
  splash: string;
  coordinates: string | null; // Added for map details
  narrativeDescription?: string; // Optional
  tacticalDescription?: string; // Optional
  mapUrl?: string; // Optional
  callouts?: Callout[] | null; // Optional
};

export type Weapon = {
  uuid: string;
  displayName: string;
  category: string; // Added for filtering
  displayIcon: string;
  fireRate?: number;
  magazineSize?: number;
  reloadTimeSeconds?: number;
  firstBulletAccuracy?: number;
};
