"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Clock3,
  CloudSun,
  FileUp,
  Gauge,
  MapPinned,
  Mountain,
  Route,
  Users,
} from "lucide-react";

type RoutePoint = {
  lat: number;
  lng: number;
  elevation?: number;
  time?: string;
};

type ParsedRoute = {
  name: string;
  points: RoutePoint[];
  distanceKm: number;
  elevationGainM: number;
  durationLabel: string;
  bounds: {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
  };
};

type RiderComparison = {
  name: string;
  style: string;
  time: string;
  note: string;
  delta: string;
};

declare global {
  interface Window {
    google?: any;
    initLatitudAustralMap?: () => void;
  }
}

const comparison: RiderComparison[] = [
  {
    name: "Sofia R.",
    style: "Steady climber",
    time: "3h 36m",
    note: "Best split on the final climb",
    delta: "-8 min",
  },
  {
    name: "Mateo V.",
    style: "Fast gravel",
    time: "3h 51m",
    note: "Strongest rolling sector",
    delta: "+7 min",
  },
  {
    name: "Club average",
    style: "Similar conditions",
    time: "4h 02m",
    note: "Low wind, dry surface",
    delta: "+18 min",
  },
];

const samplePoints: RoutePoint[] = [
  { lat: -41.133, lng: -71.31, elevation: 812, time: "2026-05-28T08:00:00Z" },
  { lat: -41.15, lng: -71.24, elevation: 842, time: "2026-05-28T08:18:00Z" },
  { lat: -41.188, lng: -71.205, elevation: 935, time: "2026-05-28T08:46:00Z" },
  { lat: -41.218, lng: -71.145, elevation: 1024, time: "2026-05-28T09:24:00Z" },
  { lat: -41.196, lng: -71.083, elevation: 940, time: "2026-05-28T10:03:00Z" },
  { lat: -41.154, lng: -71.062, elevation: 886, time: "2026-05-28T10:32:00Z" },
  { lat: -41.115, lng: -71.11, elevation: 902, time: "2026-05-28T11:11:00Z" },
  { lat: -41.101, lng: -71.182, elevation: 830, time: "2026-05-28T11:42:00Z" },
];

function haversine(a: RoutePoint, b: RoutePoint) {
  const radiusKm = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * radiusKm * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function toRad(value: number) {
  return (value * Math.PI) / 180;
}

function formatDuration(start?: string, end?: string) {
  if (!start || !end) return "No time data";

  const ms = new Date(end).getTime() - new Date(start).getTime();
  if (!Number.isFinite(ms) || ms <= 0) return "No time data";

  const minutes = Math.round(ms / 60000);
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;

  return hours > 0 ? `${hours}h ${remaining}m` : `${remaining}m`;
}

function buildRoute(name: string, points: RoutePoint[]): ParsedRoute {
  const bounds = points.reduce(
    (acc, point) => ({
      minLat: Math.min(acc.minLat, point.lat),
      maxLat: Math.max(acc.maxLat, point.lat),
      minLng: Math.min(acc.minLng, point.lng),
      maxLng: Math.max(acc.maxLng, point.lng),
    }),
    {
      minLat: points[0].lat,
      maxLat: points[0].lat,
      minLng: points[0].lng,
      maxLng: points[0].lng,
    },
  );

  const distanceKm = points.reduce((total, point, index) => {
    if (index === 0) return total;
    return total + haversine(points[index - 1], point);
  }, 0);

  const elevationGainM = points.reduce((total, point, index) => {
    if (index === 0) return total;
    const previous = points[index - 1].elevation;
    if (previous === undefined || point.elevation === undefined) return total;
    const gain = point.elevation - previous;
    return gain > 1 ? total + gain : total;
  }, 0);

  return {
    name,
    points,
    distanceKm,
    elevationGainM,
    durationLabel: formatDuration(points[0]?.time, points.at(-1)?.time),
    bounds,
  };
}

function parseGpx(xml: string, fallbackName: string) {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const parserError = doc.querySelector("parsererror");
  if (parserError) {
    throw new Error("El archivo GPX no se pudo leer.");
  }

  const pointNodes = Array.from(doc.querySelectorAll("trkpt, rtept"));
  const points = pointNodes
    .map((node) => {
      const lat = Number(node.getAttribute("lat"));
      const lng = Number(node.getAttribute("lon"));
      const elevationText = node.querySelector("ele")?.textContent;
      const time = node.querySelector("time")?.textContent ?? undefined;

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;

      return {
        lat,
        lng,
        elevation:
          elevationText && Number.isFinite(Number(elevationText))
            ? Number(elevationText)
            : undefined,
        time,
      };
    })
    .filter(Boolean) as RoutePoint[];

  if (points.length < 2) {
    throw new Error("El GPX necesita al menos dos puntos de ruta.");
  }

  const routeName =
    doc.querySelector("metadata > name")?.textContent ??
    doc.querySelector("trk > name")?.textContent ??
    fallbackName.replace(/\.gpx$/i, "");

  return buildRoute(routeName, points);
}

function useGoogleMaps(route: ParsedRoute) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "ready" | "missing" | "error">(
    "idle",
  );

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!key) {
      setStatus("missing");
      return;
    }

    const render = () => {
      if (!containerRef.current || !window.google) return;

      const center = {
        lat: (route.bounds.minLat + route.bounds.maxLat) / 2,
        lng: (route.bounds.minLng + route.bounds.maxLng) / 2,
      };
      const map = new window.google.maps.Map(containerRef.current, {
        center,
        zoom: 11,
        disableDefaultUI: true,
        zoomControl: true,
        mapTypeId: "terrain",
      });
      const path = route.points.map((point) => ({
        lat: point.lat,
        lng: point.lng,
      }));
      const line = new window.google.maps.Polyline({
        path,
        geodesic: true,
        strokeColor: "#7c2532",
        strokeOpacity: 1,
        strokeWeight: 4,
      });
      line.setMap(map);

      const bounds = new window.google.maps.LatLngBounds();
      path.forEach((point) => bounds.extend(point));
      map.fitBounds(bounds, 48);
      setStatus("ready");
    };

    if (window.google?.maps) {
      render();
      return;
    }

    window.initLatitudAustralMap = render;
    const existing = document.querySelector<HTMLScriptElement>(
      "script[data-latitud-google-maps]",
    );

    if (existing) return;

    const script = document.createElement("script");
    script.dataset.latitudGoogleMaps = "true";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&callback=initLatitudAustralMap`;
    script.async = true;
    script.defer = true;
    script.onerror = () => setStatus("error");
    document.head.appendChild(script);
  }, [route]);

  return { containerRef, status };
}

function RoutePreview({ route }: { route: ParsedRoute }) {
  const width = 840;
  const height = 460;
  const padding = 42;
  const lngRange = route.bounds.maxLng - route.bounds.minLng || 1;
  const latRange = route.bounds.maxLat - route.bounds.minLat || 1;

  const projected = route.points.map((point) => {
    const x =
      padding +
      ((point.lng - route.bounds.minLng) / lngRange) * (width - padding * 2);
    const y =
      padding +
      (1 - (point.lat - route.bounds.minLat) / latRange) *
        (height - padding * 2);

    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <svg
      aria-label="Route preview"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      viewBox={`0 0 ${width} ${height}`}
    >
      <defs>
        <pattern
          height="34"
          id="route-grid"
          patternUnits="userSpaceOnUse"
          width="34"
        >
          <path
            d="M 34 0 L 0 0 0 34"
            fill="none"
            stroke="rgba(255,250,240,0.08)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect fill="#26231f" height={height} width={width} />
      <rect fill="url(#route-grid)" height={height} width={width} />
      <polyline
        fill="none"
        points={projected.join(" ")}
        stroke="#b9c6c3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="12"
      />
      <polyline
        fill="none"
        points={projected.join(" ")}
        stroke="#7c2532"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <circle fill="#fffaf0" r="8" cx={projected[0].split(",")[0]} cy={projected[0].split(",")[1]} />
      <circle
        fill="#9b4e3d"
        r="8"
        cx={projected.at(-1)?.split(",")[0]}
        cy={projected.at(-1)?.split(",")[1]}
      />
    </svg>
  );
}

function MapPanel({ route }: { route: ParsedRoute }) {
  const { containerRef, status } = useGoogleMaps(route);

  return (
    <div className="relative min-h-[460px] overflow-hidden border border-bone/10 bg-carbon">
      <div className="absolute inset-0">
        {status === "ready" ? null : <RoutePreview route={route} />}
        <div
          className={status === "ready" ? "h-full w-full" : "hidden"}
          ref={containerRef}
        />
      </div>
      <div className="absolute left-5 top-5 border border-bone/15 bg-ink/72 px-4 py-3 text-bone backdrop-blur">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-skycold">
          {status === "ready" ? "Google Maps" : "Route preview"}
        </p>
        <p className="mt-1 text-sm text-bone/70">
          {status === "missing"
            ? "Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to enable Google Maps."
            : "GPX line rendered from uploaded coordinates."}
        </p>
      </div>
    </div>
  );
}

export function GpxUploadExperience() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    buildRoute("Southern Sample Loop", samplePoints),
  );
  const [fileName, setFileName] = useState("sample-route.gpx");
  const [error, setError] = useState("");

  const speedKmh = useMemo(() => {
    const first = route.points[0]?.time;
    const last = route.points.at(-1)?.time;
    if (!first || !last) return undefined;
    const hours = (new Date(last).getTime() - new Date(first).getTime()) / 3600000;
    if (!Number.isFinite(hours) || hours <= 0) return undefined;
    return route.distanceKm / hours;
  }, [route]);

  async function handleFile(file?: File) {
    if (!file) return;

    try {
      setError("");
      const xml = await file.text();
      setRoute(parseGpx(xml, file.name));
      setFileName(file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo leer el GPX.");
    }
  }

  return (
    <div className="bg-paper text-bone">
      <section className="border-b border-bone/10 bg-ink px-5 pb-14 pt-28 text-bone sm:px-8">
        <div className="mx-auto max-w-7xl">
          <a
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-bone/70 transition hover:text-bone"
            href="/"
          >
            Back home
            <ArrowUpRight size={14} />
          </a>
          <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-skycold">
                GPX upload
              </p>
              <h1 className="mt-5 font-display text-6xl leading-none sm:text-7xl">
                Turn a ride file into a premium route.
              </h1>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-bone/72">
              Upload a GPX, preview the path, read distance and elevation, then
              compare it against other riders without turning the product into a
              race feed.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:px-8 lg:grid-cols-[380px_1fr]">
        <aside className="border border-bone/10 bg-carbon p-5">
          <label
            className="flex min-h-44 cursor-pointer flex-col items-center justify-center border border-dashed border-bone/24 bg-paper px-5 text-center transition hover:border-clay hover:bg-ink"
            htmlFor="gpx-upload"
          >
            <FileUp className="text-wine" size={34} strokeWidth={1.7} />
            <span className="mt-5 text-sm font-bold uppercase tracking-[0.18em]">
              Upload GPX
            </span>
            <span className="mt-2 text-sm leading-6 text-bone/56">
              Export from Garmin, Wahoo, Komoot, Ride with GPS, or Strava.
            </span>
          </label>
          <input
            accept=".gpx,application/gpx+xml,text/xml,application/xml"
            className="sr-only"
            id="gpx-upload"
            onChange={(event) => handleFile(event.target.files?.[0])}
            type="file"
          />
          {error ? (
            <p className="mt-4 border border-wine/30 bg-wine/10 px-4 py-3 text-sm text-wine">
              {error}
            </p>
          ) : null}

          <div className="mt-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-bone/45">
              Current file
            </p>
            <p className="break-words font-semibold">{fileName}</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <Metric icon={Route} label="Distance" value={`${route.distanceKm.toFixed(1)} km`} />
            <Metric
              icon={Mountain}
              label="Gain"
              value={`${Math.round(route.elevationGainM)} m`}
            />
            <Metric icon={Clock3} label="Time" value={route.durationLabel} />
            <Metric
              icon={Gauge}
              label="Avg speed"
              value={speedKmh ? `${speedKmh.toFixed(1)} km/h` : "No data"}
            />
          </div>
        </aside>

        <div>
          <MapPanel route={route} />
          <div className="mt-5 flex flex-col justify-between gap-3 border border-bone/10 bg-carbon px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-wine">
                Parsed route
              </p>
              <h2 className="mt-1 font-display text-3xl">{route.name}</h2>
            </div>
            <p className="text-sm text-bone/58">{route.points.length} GPS points</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border border-bone/10 bg-carbon p-6 text-bone">
            <CloudSun className="text-skycold" size={28} strokeWidth={1.7} />
            <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-skycold">
              Premium comparison
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight">
              Compare the ride, not the ego.
            </h2>
            <p className="mt-4 text-sm leading-7 text-bone/66">
              The MVP can compare time, sectors, conditions, and route feel. The
              brand stays aspirational: insight first, leaderboard second.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {comparison.map((rider) => (
              <article className="border border-bone/10 bg-carbon p-5" key={rider.name}>
                <div className="flex items-center justify-between gap-3">
                  <Users className="text-clay" size={22} strokeWidth={1.7} />
                  <span className="text-sm font-semibold text-wine">{rider.delta}</span>
                </div>
                <h3 className="mt-8 font-display text-3xl">{rider.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-bone/45">
                  {rider.style}
                </p>
                <p className="mt-5 text-2xl font-semibold">{rider.time}</p>
                <p className="mt-3 text-sm leading-6 text-bone/62">{rider.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Activity;
  label: string;
  value: string;
}) {
  return (
    <div className="border border-bone/10 bg-paper p-3">
      <Icon className="text-clay" size={18} strokeWidth={1.8} />
      <p className="mt-4 text-xs text-bone/45">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}
