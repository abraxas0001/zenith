"use client";

import { useEffect, useMemo } from "react";
import L from "leaflet";
import {
  CircleMarker,
  LayerGroup,
  LayersControl,
  MapContainer,
  Marker,
  Polygon,
  Polyline,
  ScaleControl,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import {
  CORRIDOR_MARKERS,
  CORRIDOR_ROUTE_SEGMENTS,
  NIMZ_ILLUSTRATIVE_RING,
  segmentKm,
  segmentLine,
  segmentMidpoint,
} from "@/data/corridorMap";

const ESRI_SAT =
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const OSM = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

function FitCorridorBounds() {
  const map = useMap();
  useEffect(() => {
    const t = window.setTimeout(() => {
      map.invalidateSize();
      const first = CORRIDOR_MARKERS[0];
      const b = L.latLngBounds([first.lat, first.lon], [first.lat, first.lon]);
      CORRIDOR_MARKERS.slice(1).forEach((m) => b.extend([m.lat, m.lon]));
      NIMZ_ILLUSTRATIVE_RING.forEach((p) => b.extend([p.lat, p.lon]));
      map.fitBounds(b, { padding: [52, 52], maxZoom: 9, animate: true });
    }, 100);
    return () => window.clearTimeout(t);
  }, [map]);
  return null;
}

function distanceBadgeIcon(km: number) {
  return L.divIcon({
    className: "corridor-dist-badge",
    html: `<span>~${km} km</span>`,
    iconSize: [58, 24],
    iconAnchor: [29, 12],
  });
}

const nimzLatLngs: [number, number][] = NIMZ_ILLUSTRATIVE_RING.map((p) => [p.lat, p.lon]);

type Props = { variant?: "full" | "teaser" };

export default function CorridorLeafletMap({ variant = "full" }: Props) {
  const useOsmByDefault = variant === "full";
  const heightClass =
    variant === "teaser"
      ? "h-[min(36vh,240px)] min-h-[200px]"
      : "min-h-[300px] h-[min(50vh,440px)] md:h-[min(56vh,520px)] lg:h-[min(58vh,560px)]";

  const center = useMemo((): [number, number] => [17.52, 77.45], []);

  return (
    <div
      className={`corridor-leaflet-wrap relative w-full overflow-hidden rounded-2xl border border-violet-400/30 bg-[#12071f] shadow-[0_0_36px_rgba(88,28,135,0.2)] ${heightClass}`}
    >
      <MapContainer
        center={center}
        zoom={8}
        className="h-full w-full min-h-[inherit] rounded-2xl [&_.leaflet-control-attribution]:max-w-[min(100%,calc(100vw-2rem))] [&_.leaflet-control-attribution]:whitespace-normal [&_.leaflet-control-attribution]:text-[0.55rem]"
        scrollWheelZoom
        preferCanvas
      >
        <FitCorridorBounds />
        <ScaleControl position="bottomleft" imperial={false} />
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked={!useOsmByDefault} name="Satellite">
            <TileLayer
              attribution='Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
              url={ESRI_SAT}
              maxZoom={19}
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer checked={useOsmByDefault} name="Map (OSM)">
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>' url={OSM} maxZoom={19} />
          </LayersControl.BaseLayer>
        </LayersControl>

        <Polygon
          positions={nimzLatLngs}
          pathOptions={{
            color: "#c4b5fd",
            weight: 1.5,
            dashArray: "6 6",
            fillColor: "#7c3aed",
            fillOpacity: 0.12,
          }}
        >
          <Tooltip sticky className="corridor-map-tip">
            NIMZ programme belt (illustrative — not a legal boundary)
          </Tooltip>
        </Polygon>

        <LayerGroup>
          {CORRIDOR_ROUTE_SEGMENTS.map((seg) => {
            const km = segmentKm(seg.from, seg.to);
            const mid = segmentMidpoint(seg.from, seg.to);
            return (
              <LayerGroup key={`${seg.from}-${seg.to}`}>
                <Polyline
                  positions={segmentLine(seg.from, seg.to)}
                  pathOptions={{
                    color: seg.color,
                    weight: 4,
                    opacity: 0.88,
                    lineCap: "round",
                    lineJoin: "round",
                  }}
                >
                  <Tooltip className="corridor-map-tip">Straight-line ~{km} km (roads differ)</Tooltip>
                </Polyline>
                <Marker position={[mid.lat, mid.lon]} icon={distanceBadgeIcon(km)} interactive={false} />
              </LayerGroup>
            );
          })}
        </LayerGroup>

        {CORRIDOR_MARKERS.map((m) => (
          <CircleMarker
            key={m.id}
            center={[m.lat, m.lon]}
            radius={variant === "teaser" ? 5 : 7}
            pathOptions={{
              color: "#5b21b6",
              weight: 2,
              fillColor: "#e9d5ff",
              fillOpacity: 0.95,
            }}
          >
            <Tooltip
              direction="top"
              offset={[0, -6]}
              opacity={1}
              permanent={variant === "full"}
              className="corridor-map-tip"
            >
              {m.label}
            </Tooltip>
          </CircleMarker>
        ))}

      </MapContainer>

      <p className="pointer-events-none absolute bottom-1 left-2 right-2 z-[500] text-[0.55rem] leading-snug text-violet-100/90 md:left-3 md:text-[0.58rem]">
        Pins use WGS84; zoom and pan stay locked to the basemap. Distances are great-circle km (indicative). NIMZ is a
        policy framework — shaded area is schematic.
      </p>
    </div>
  );
}
