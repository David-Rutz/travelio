import { useEffect, useRef } from 'react';
import { IconPlus, IconRoute } from '../components/Icons';
import type { Screen, Place } from '../types';

interface Props {
  places: Place[];
  onNavigate: (s: Screen) => void;
}

export default function MapScreen({ places, onNavigate }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const L = (window as any).L;
    if (!L) return;

    const map = L.map(mapRef.current, {
      center: [48, 10],
      zoom: 4,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Color coded markers
    const createIcon = (color: string, emoji: string) => L.divIcon({
      html: `<div style="width:32px;height:38px;display:flex;flex-direction:column;align-items:center">
        <div style="width:28px;height:28px;border-radius:50% 50% 50% 0;background:${color};transform:rotate(-45deg);border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center">
          <span style="transform:rotate(45deg);font-size:13px">${emoji}</span>
        </div>
      </div>`,
      iconSize: [32, 38], iconAnchor: [16, 38], popupAnchor: [0, -38],
      className: '',
    });

    const destIcon = createIcon('#FF7043', '🎯');
    const stopIcon = createIcon('#0A6EBD', '✈');
    const homeIcon = createIcon('#00B4A0', '🏠');

    const transportEmoji: Record<string, string> = {
      flight: '✈', train: '🚂', car: '🚗', bike: '🚴', bus: '🚌', ship: '⛴', walk: '🚶', moto: '🏍'
    };

    places.forEach(place => {
      const icon = place.type === 'home' ? homeIcon : place.type === 'destination' ? destIcon : stopIcon;
      const marker = L.marker([place.lat, place.lng], { icon }).addTo(map);

      const badgeColor = place.type === 'home' ? '#00B4A0' : place.type === 'destination' ? '#FF7043' : '#0A6EBD';
      const badgeText = place.type === 'home' ? 'Heimat' : place.type === 'destination' ? 'Zielort' : 'Zwischenort';

      marker.bindPopup(`
        <div style="font-family:Inter,sans-serif;min-width:160px;padding:4px">
          <div style="font-size:15px;font-weight:700;color:#0A2540">${place.name} ${place.countryFlag}</div>
          <div style="font-size:11px;color:#7A8FA6;margin-top:3px">${place.nights > 0 ? `${place.nights} Nächte` : 'Zwischenstopp'}</div>
          <div style="margin-top:6px">
            <span style="display:inline-block;padding:2px 8px;border-radius:10px;font-size:10px;font-weight:600;background:${badgeColor};color:#fff">${badgeText}</span>
            <span style="display:inline-block;padding:2px 8px;border-radius:10px;font-size:10px;background:#F5F0E8;color:#3D5A7A;margin-left:4px">${transportEmoji[place.transport] || ''} ${place.transport}</span>
          </div>
        </div>
      `);
    });

    // Draw route lines
    const sorted = [...places].sort((a, b) => a.arrivalDate.localeCompare(b.arrivalDate));
    if (sorted.length > 1) {
      const latlngs = sorted.map(p => [p.lat, p.lng]);
      L.polyline(latlngs, {
        color: '#00D2FF', weight: 2.5, opacity: 0.8,
        dashArray: '6, 5',
      }).addTo(map);
    }

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const recentPlaces = places.filter(p => p.type !== 'home').slice(-3).reverse();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <span className="topbar-title">Travelio Map</span>
        <div className="topbar-icons">
          <button className="icon-btn" onClick={() => onNavigate('trips')}><IconRoute size={18} /></button>
          <button className="icon-btn" onClick={() => onNavigate('add-place')}><IconPlus size={18} /></button>
        </div>
      </div>

      {/* Leaflet map */}
      <div ref={mapRef} style={{ flex: 1, minHeight: 0 }} />

      {/* Style switcher overlay */}
      <div style={{ position: 'absolute', top: 64, right: 12, display: 'flex', gap: 3, zIndex: 1000 }}>
        {['Street','Sat','Terrain'].map((s, i) => (
          <button key={s} style={{
            fontSize: 9, padding: '4px 8px', borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.8)',
            background: i === 0 ? 'var(--text)' : 'rgba(255,255,255,0.9)',
            color: i === 0 ? '#fff' : 'var(--text)', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontWeight: 500,
            boxShadow: '0 1px 4px rgba(0,0,0,0.2)'
          }}>{s}</button>
        ))}
      </div>

      {/* Legend */}
      <div style={{ position: 'absolute', bottom: 160, left: 12, display: 'flex', flexDirection: 'column', gap: 4, zIndex: 1000 }}>
        {[['#00B4A0','Heimat'],['#FF7043','Zielort'],['#0A6EBD','Zwischenort']].map(([c,l]) => (
          <div key={l} style={{ background: 'rgba(255,255,255,0.92)', borderRadius: 6, padding: '4px 8px', fontSize: 9, display: 'flex', alignItems: 'center', gap: 5, boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
            <span style={{ color: 'var(--text)', fontWeight: 500 }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Recent places strip */}
      {recentPlaces.length > 0 && (
        <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '8px 12px 12px' }}>
          <div style={{ fontSize: 10, color: 'var(--text-3)', marginBottom: 6 }}>Zuletzt besucht</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {recentPlaces.map(p => (
              <div key={p.id} onClick={() => onNavigate('route')} style={{
                flex: 1, background: 'var(--card)', borderRadius: 10, border: '1px solid var(--border)',
                padding: '8px 10px', cursor: 'pointer'
              }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text)' }}>{p.name} {p.countryFlag}</div>
                <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 2 }}>
                  {p.nights > 0 ? `${p.nights} Nächte` : 'Stopp'} · {p.transport === 'flight' ? '✈' : p.transport === 'train' ? '🚂' : '🚗'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
