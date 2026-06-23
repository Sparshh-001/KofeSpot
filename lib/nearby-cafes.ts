import { NearbyCafe, UserLocation } from "@/types";

const OVERPASS_ENDPOINT = "https://overpass-api.de/api/interpreter";
const SEARCH_RADIUS_METERS = 15000;

type OverpassElement = {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: {
    lat: number;
    lon: number;
  };
  tags?: Record<string, string>;
};

type OverpassResponse = {
  elements?: OverpassElement[];
};

const toRadians = (value: number) => (value * Math.PI) / 180;

export function getDistanceMeters(from: UserLocation, to: UserLocation) {
  const earthRadiusMeters = 6371000;
  const latDelta = toRadians(to.latitude - from.latitude);
  const lonDelta = toRadians(to.longitude - from.longitude);
  const fromLat = toRadians(from.latitude);
  const toLat = toRadians(to.latitude);

  const a =
    Math.sin(latDelta / 2) * Math.sin(latDelta / 2) +
    Math.cos(fromLat) * Math.cos(toLat) * Math.sin(lonDelta / 2) * Math.sin(lonDelta / 2);

  return earthRadiusMeters * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(meters: number) {
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }

  return `${(meters / 1000).toFixed(1)} km`;
}

function formatAddress(tags: Record<string, string> = {}) {
  const streetAddress = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
  const parts = [
    streetAddress,
    tags["addr:neighbourhood"] || tags["addr:suburb"],
    tags["addr:city"] || tags["addr:town"] || tags["addr:village"],
    tags["addr:postcode"],
  ].filter(Boolean);

  return parts.length ? parts.join(", ") : "Address not listed in OpenStreetMap";
}

function buildOverpassQuery({ latitude, longitude }: UserLocation) {
  return `
    [out:json][timeout:25];
    (
      node["amenity"="cafe"](around:${SEARCH_RADIUS_METERS},${latitude},${longitude});
      way["amenity"="cafe"](around:${SEARCH_RADIUS_METERS},${latitude},${longitude});
      relation["amenity"="cafe"](around:${SEARCH_RADIUS_METERS},${latitude},${longitude});
    );
    out center tags;
  `;
}

export async function fetchNearbyCafes(location: UserLocation): Promise<NearbyCafe[]> {
  const response = await fetch(OVERPASS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: new URLSearchParams({ data: buildOverpassQuery(location) }),
  });

  if (!response.ok) {
    throw new Error("OpenStreetMap cafe search is unavailable right now. Please try again in a moment.");
  }

  const payload = (await response.json()) as OverpassResponse;
  const cafes = (payload.elements || [])
    .map((element): NearbyCafe | null => {
      const latitude = element.lat ?? element.center?.lat;
      const longitude = element.lon ?? element.center?.lon;

      if (typeof latitude !== "number" || typeof longitude !== "number") {
        return null;
      }

      const tags = element.tags || {};
      const distanceMeters = getDistanceMeters(location, { latitude, longitude });

      return {
        id: `${element.type}-${element.id}`,
        name: tags.name || "Unnamed cafe",
        address: formatAddress(tags),
        distanceMeters,
        latitude,
        longitude,
        osmType: element.type,
        osmId: element.id,
      };
    })
    .filter((cafe): cafe is NearbyCafe => Boolean(cafe))
    .sort((a, b) => a.distanceMeters - b.distanceMeters);

  return cafes;
}
