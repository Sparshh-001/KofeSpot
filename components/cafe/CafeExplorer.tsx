"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Compass,
  Loader2,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { NearbyCafe, UserLocation } from "@/types";
import { fetchNearbyCafes, formatDistance } from "@/lib/nearby-cafes";

type FetchState = "idle" | "locating" | "fetching" | "ready" | "error";

function NearbyCafeCard({ cafe }: { cafe: NearbyCafe }) {
  const coordinates = `${cafe.latitude.toFixed(5)}, ${cafe.longitude.toFixed(5)}`;
  const osmUrl = `https://www.openstreetmap.org/${cafe.osmType}/${cafe.osmId}`;

  return (
    <a
      href={osmUrl}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-[1.75rem] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
            <Navigation size={13} />
            {formatDistance(cafe.distanceMeters)}
          </p>
          <h3 className="text-2xl font-semibold leading-tight">{cafe.name}</h3>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-roast transition group-hover:bg-roast group-hover:text-white">
          <MapPin size={18} />
        </span>
      </div>

      <div className="space-y-4 text-sm text-ink/60">
        <p className="flex gap-2 leading-6">
          <MapPin size={15} className="mt-1 shrink-0 text-ink/35" />
          {cafe.address}
        </p>
        <div className="rounded-2xl border border-ink/10 bg-cream/55 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[.16em] text-ink/40">Coordinates</p>
          <p className="mt-1 font-mono text-xs text-ink/70">{coordinates}</p>
        </div>
      </div>
    </a>
  );
}

function getBrowserLocation(): Promise<UserLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Your browser does not support location sharing."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          reject(new Error("Location permission was denied. Please allow location access to find nearby cafes."));
          return;
        }

        reject(new Error("We could not read your location. Please check your browser settings and try again."));
      },
      {
        enableHighAccuracy: true,
        maximumAge: 60000,
        timeout: 12000,
      },
    );
  });
}

export function CafeExplorer({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [distance, setDistance] = useState("any");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cafes, setCafes] = useState<NearbyCafe[]>([]);
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [fetchState, setFetchState] = useState<FetchState>("idle");
  const [error, setError] = useState("");

  const loadNearbyCafes = useCallback(async () => {
    try {
      setError("");
      setFetchState("locating");
      const currentLocation = await getBrowserLocation();
      setLocation(currentLocation);

      setFetchState("fetching");
      const nearbyCafes = await fetchNearbyCafes(currentLocation);
      setCafes(nearbyCafes);
      setFetchState("ready");
    } catch (err) {
      setFetchState("error");
      setCafes([]);
      setError(err instanceof Error ? err.message : "Something went wrong while finding nearby cafes.");
    }
  }, []);

  useEffect(() => {
    loadNearbyCafes();
  }, [loadNearbyCafes]);

  const filtered = useMemo(
    () =>
      cafes.filter((cafe) => {
        const q = query.toLowerCase();

        return (
          (!q || `${cafe.name} ${cafe.address}`.toLowerCase().includes(q)) &&
          (distance === "any" || cafe.distanceMeters <= Number(distance))
        );
      }),
    [cafes, query, distance],
  );

  const isLoading = fetchState === "locating" || fetchState === "fetching";
  const statusCopy =
    fetchState === "locating"
      ? "Waiting for browser location permission..."
      : "Searching OpenStreetMap cafes within 15 km...";

  const filters = (
    <div className="space-y-8">
      <div>
        <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-ink/45">Distance</p>
        <div className="space-y-2">
          {[
            ["any", "Any distance"],
            ["1000", "Under 1 km"],
            ["5000", "Under 5 km"],
            ["10000", "Under 10 km"],
            ["12000", "Under 12 km"],
          ].map(([value, label]) => (
            <button
              onClick={() => setDistance(value)}
              key={value}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm ${
                distance === value ? "bg-roast text-white" : "hover:bg-latte/50"
              }`}
            >
              {label}
              <span className={`h-2 w-2 rounded-full ${distance === value ? "bg-white" : "bg-ink/15"}`} />
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={() => {
          setDistance("any");
          setQuery("");
        }}
        className="text-sm font-bold text-roast underline underline-offset-4"
      >
        Clear filters
      </button>
    </div>
  );

  return (
    <>
      <div className="mb-8 flex gap-3">
        <label className="flex flex-1 items-center gap-3 rounded-2xl border border-ink/10 bg-white px-5 shadow-sm">
          <Search size={19} className="text-ink/40" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search nearby cafes by name or address"
            className="w-full bg-transparent py-4 outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </label>
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-white px-5 font-bold lg:hidden"
        >
          <SlidersHorizontal size={18} />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      {filtersOpen && <div className="mb-7 rounded-2xl bg-white p-5 lg:hidden">{filters}</div>}

      <div className="mb-7 flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-roast">
            <LocateFixed size={19} />
          </span>
          <div>
            <p className="text-sm font-bold">{location ? "Using your current location" : "Find cafes near you"}</p>
            <p className="text-xs text-ink/50">
              {location
                ? `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)} · 2 km radius`
                : "Your browser will ask for permission before sharing coordinates."}
            </p>
          </div>
        </div>
        <button
          onClick={loadNearbyCafes}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Compass size={16} />}
          Refresh nearby
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">{filters}</aside>
        <div>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-ink/55">
              <strong className="text-ink">{filtered.length} cafes</strong> found nearby
            </p>
            <select className="bg-transparent text-sm font-semibold outline-none">
              <option>Nearest first</option>
            </select>
          </div>

          {isLoading ? (
            <div className="rounded-3xl bg-white p-14 text-center">
              <Loader2 className="mx-auto mb-5 animate-spin text-roast" size={32} />
              <h2 className="text-3xl">Finding nearby cafes</h2>
              <p className="mt-2 text-ink/55">{statusCopy}</p>
            </div>
          ) : fetchState === "error" ? (
            <div className="rounded-3xl bg-white p-14 text-center">
              <h2 className="text-3xl">Location access needed</h2>
              <p className="mx-auto mt-2 max-w-md text-ink/55">{error}</p>
              <button onClick={loadNearbyCafes} className="mt-6 rounded-full bg-roast px-6 py-3 text-sm font-bold text-white">
                Try again
              </button>
            </div>
          ) : filtered.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((cafe) => (
                <NearbyCafeCard key={cafe.id} cafe={cafe} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-14 text-center">
              <h2 className="text-3xl">No cafes found</h2>
              <p className="mt-2 text-ink/55">OpenStreetMap did not return cafes within 2 km, or your filters are too narrow.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
