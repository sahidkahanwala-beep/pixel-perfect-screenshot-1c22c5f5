import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { TOWNS } from "@/lib/site-data";

maplibregl.setWorkerUrl(workerUrl);

export default function MapView({ active, onHover }: { active: number | null; onHover: (i: number | null) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const pins = useRef<HTMLDivElement[]>([]);
  useEffect(() => {
    if (!box.current) return;
    const map = new maplibregl.Map({
      container: box.current,
      style: "https://tiles.openfreemap.org/styles/dark",
      center: [-3.43, 53.255], zoom: 9.4, scrollZoom: false, attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    map.on("load", () => {
      const base = TOWNS[0]!;
      const pts = 64, km = 12, coords: [number, number][] = [];
      for (let k = 0; k <= pts; k++) {
        const a = (k / pts) * Math.PI * 2;
        coords.push([base.lng + (km / (111.32 * Math.cos((base.lat * Math.PI) / 180))) * Math.cos(a), base.lat + (km / 110.57) * Math.sin(a)]);
      }
      map.addSource("radius", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [coords] } } });
      map.addLayer({ id: "radius-fill", type: "fill", source: "radius", paint: { "fill-color": "#B8925A", "fill-opacity": 0.12 } });
      map.addLayer({ id: "radius-line", type: "line", source: "radius", paint: { "line-color": "#B8925A", "line-opacity": 0.5, "line-width": 1 } });
    });
    pins.current = TOWNS.map((t, i) => {
      const el = document.createElement("div");
      el.className = "pin" + (t.base ? " pin-base" : "");
      el.textContent = String(i + 1);
      el.setAttribute("aria-label", t.name);
      el.addEventListener("mouseenter", () => onHover(i));
      el.addEventListener("mouseleave", () => onHover(null));
      new maplibregl.Marker({ element: el }).setLngLat([t.lng, t.lat]).addTo(map);
      return el;
    });
    return () => map.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    pins.current.forEach((el, i) => el.classList.toggle("active", i === active));
  }, [active]);
  return <div ref={box} className="size-full" />;
}
