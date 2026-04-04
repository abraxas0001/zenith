/**
 * Geographic data for the interactive corridor map (Leaflet).
 * Coordinates are WGS84; verify on survey before legal use.
 */

export type CorridorMarker = {
  id: string;
  label: string;
  lat: number;
  lon: number;
};

/** Reference points — markers and polylines use the same coordinates (zoom/pan stay aligned). */
export const CORRIDOR_MARKERS: CorridorMarker[] = [
  { id: "orr", label: "Hyderabad / ORR", lat: 17.385, lon: 78.486 },
  { id: "zaheerabad", label: "Zaheerabad", lat: 17.674, lon: 77.607 },
  { id: "buchenalli", label: "Buchenalli", lat: 17.5303, lon: 77.6762 },
  /** Village-scale reference (Humnabad taluk, Bidar dist.) — refine to your parcel if needed. */
  { id: "hallikhed", label: "Hallikhed", lat: 17.771678, lon: 77.132308 },
];

/**
 * Illustrative NIMZ programme belt (Zaheerabad–Sangareddy context). Schematic only.
 */
export const NIMZ_ILLUSTRATIVE_RING: { lat: number; lon: number }[] = [
  { lat: 17.5, lon: 77.66 },
  { lat: 17.48, lon: 77.92 },
  { lat: 17.62, lon: 78.05 },
  { lat: 17.74, lon: 77.82 },
  { lat: 17.68, lon: 77.58 },
];

export function haversineKm(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const la1 = toRad(a.lat);
  const la2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(h))));
}

const byId = Object.fromEntries(CORRIDOR_MARKERS.map((m) => [m.id, m])) as Record<
  string,
  CorridorMarker
>;

export const CORRIDOR_ROUTE_SEGMENTS: {
  from: string;
  to: string;
  color: string;
}[] = [
  { from: "orr", to: "zaheerabad", color: "#a78bfa" },
  { from: "zaheerabad", to: "buchenalli", color: "#818cf8" },
  { from: "zaheerabad", to: "hallikhed", color: "#22d3ee" },
];

export function segmentLine(fromId: string, toId: string): [number, number][] {
  const a = byId[fromId];
  const b = byId[toId];
  return [
    [a.lat, a.lon],
    [b.lat, b.lon],
  ];
}

export function segmentKm(fromId: string, toId: string): number {
  return haversineKm(byId[fromId], byId[toId]);
}

export function segmentMidpoint(fromId: string, toId: string): { lat: number; lon: number } {
  const a = byId[fromId];
  const b = byId[toId];
  return { lat: (a.lat + b.lat) / 2, lon: (a.lon + b.lon) / 2 };
}
