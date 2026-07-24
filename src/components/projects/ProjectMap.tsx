'use client';

import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';

interface ProjectMapProps {
  latitude: number;
  longitude: number;
  title: string;
  city?: string;
  country?: string;
}

export default function ProjectMap({ latitude, longitude, title, city, country }: ProjectMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    let map: L.Map | null = null;
    let marker: L.Marker | null = null;

    const initMap = async () => {
      const L = (await import('leaflet')).default;
      if (!mapContainerRef.current || mapInstanceRef.current) return;

      // Fix icon paths
      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      });

      map = L.map(mapContainerRef.current, {
        zoomControl: false,
        scrollWheelZoom: false,
      }).setView([latitude, longitude], 13);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      marker = L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup(`<b>${title}</b>${city ? `<br>${city}` : ''}${country ? `, ${country}` : ''}`);

      mapInstanceRef.current = map;

      // Invalidate size after mount
      setTimeout(() => map?.invalidateSize(), 100);
    };

    initMap();

    return () => {
      if (map) {
        map.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [latitude, longitude, title, city, country]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg group">
      <div ref={mapContainerRef} className="h-[300px] md:h-[400px] w-full z-0" />
      <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg shadow-md text-sm font-medium text-slate-700 z-[1000]">
        <MapPin className="w-4 h-4 text-orange-500" />
        {city}, {country}
      </div>
      <button
        onClick={() => {
          if (mapInstanceRef.current) {
            const center = mapInstanceRef.current.getCenter();
            window.open(
              `https://www.openstreetmap.org/directions?from=&to=${center.lat}%2C${center.lng}`,
              '_blank'
            );
          }
        }}
        className="absolute bottom-4 right-4 px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors z-[1000] shadow-lg"
      >
        Itinéraire
      </button>
    </div>
  );
}
