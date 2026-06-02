import { useState, useEffect } from 'react';
import { IconBell, IconFriends, IconBack } from '../components/Icons';
import type { Screen, User, Place } from '../types';
import { GREETINGS } from '../store';

interface Props {
  user: User | null;
  places: Place[];
  isDemo: boolean;
  onNavigate: (s: Screen) => void;
}

export default function StatsScreen({ user, places, isDemo, onNavigate }: Props) {
  const [greetIdx, setGreetIdx] = useState(0);
  const [greetVisible, setGreetVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreetVisible(false);
      setTimeout(() => { setGreetIdx(i => (i + 1) % GREETINGS.length); setGreetVisible(true); }, 400);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const countries = [...new Set(places.filter(p => p.type !== 'home').map(p => p.country))];
  const cities = places.filter(p => p.type !== 'home').length;
  const totalKm = 2390;
  const worldPct = ((countries.length / 195) * 100).toFixed(1);
  const flights = places.filter(p => p.transport === 'flight').length;
  const bikeKm = 620;
  const nights = places.reduce((a, p) => a + p.nights, 0);
  const europePct = 27;

  const flags: Record<string, string> = {
    'Schweiz': '🇨🇭', 'Deutschland': '🇩🇪', 'Frankreich': '🇫🇷',
    'Spanien': '🇪🇸', 'Portugal': '🇵🇹', 'Italien': '🇮🇹',
  };

  const firstName = user?.name.split(' ')[0] || 'Reisender';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <div>
          <div style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600, opacity: greetVisible ? 1 : 0, transition: 'opacity 0.4s' }}>
            {GREETINGS[greetIdx].text},
          </div>
          <div className="topbar-title">{firstName}</div>
        </div>
        <div className="topbar-icons">
          <button className="icon-btn" onClick={() => onNavigate('travelitos')}><IconFriends size={18} /></button>
          <button className="icon-btn"><IconBell size={18} /></button>
        </div>
      </div>

      <div className="screen-content">
        {isDemo && (
          <div className="demo-banner">
            <span>🧭 Demo-Modus aktiv</span>
            <button onClick={() => onNavigate('register')}>Konto erstellen</button>
          </div>
        )}

        {/* World discovery */}
        <div className="card fade-in">
          <div className="card-title">Weltentdeckung</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 44, fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>{worldPct}</span>
            <span style={{ fontSize: 24, color: 'var(--accent)', fontWeight: 700 }}>%</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
            {totalKm.toLocaleString()} km · {countries.length} Länder · {cities} Orte
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
            {countries.map(c => (
              <div key={c} className="flag" title={c}>{flags[c] || '🌍'}</div>
            ))}
          </div>
        </div>

        {/* Reise-DNA */}
        <div className="card fade-in" style={{ cursor: 'pointer' }} onClick={() => onNavigate('dna')}>
          <div className="card-title">Reise-DNA <span style={{ float: 'right', color: 'var(--text-3)', fontSize: 10 }}>Details →</span></div>
          <div className="dna-bar">
            <div className="dna-seg" style={{ width: '38%', background: 'var(--green)' }} />
            <div className="dna-seg" style={{ width: '22%', background: 'var(--blue)' }} />
            <div className="dna-seg" style={{ width: '28%', background: 'var(--orange)' }} />
            <div className="dna-seg" style={{ width: '12%', background: 'var(--text-3)' }} />
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="tag green">🏔 38% Natur</span>
            <span className="tag blue">🏖 22% Strand</span>
            <span className="tag orange">🏙 28% Stadt</span>
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: 'var(--text-3)' }}>
            Reise-Typ: <span style={{ color: 'var(--text)', fontWeight: 600 }}>Alpiner Entdecker</span>
          </div>
          {user && (
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
              Reisend als: <span style={{ color: 'var(--text)', fontWeight: 500 }}>
                {user.familySituation === 'family' ? `Familie · 2 Erw. + ${user.children} Kinder` :
                 user.familySituation === 'couple' ? 'Zu zweit' :
                 user.familySituation === 'alone' ? 'Alleine' : 'Gruppe'}
              </span>
            </div>
          )}
        </div>

        {/* Stats grid */}
        <div className="stat-grid fade-in">
          <div className="stat-card">
            <div className="stat-val">{flights}x</div>
            <div className="stat-lbl">✈️ Geflogen</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">{bikeKm}km</div>
            <div className="stat-lbl">🚴 Fahrrad</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">{europePct}%</div>
            <div className="stat-lbl">🇪🇺 Europa</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">{nights}N</div>
            <div className="stat-lbl">🌙 Übernacht.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DNAScreen({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  const types = [
    { icon: '🏔', name: 'Berg-Abenteurer', pct: 38, color: 'var(--green)' },
    { icon: '🏙', name: 'Stadt-Hopper', pct: 28, color: 'var(--orange)' },
    { icon: '🏖', name: 'Strand-Relaxer', pct: 22, color: 'var(--blue)' },
    { icon: '🍽', name: 'Food-Traveler', pct: 18, color: '#FF7043' },
    { icon: '🏛', name: 'Kultur-Entdecker', pct: 15, color: '#9C27B0' },
    { icon: '🚴', name: 'Aktiv-Sportler', pct: 14, color: '#00BCD4' },
    { icon: '👨‍👩‍👧‍👦', name: 'Familien-Reisender', pct: 12, color: '#4CAF50' },
    { icon: '✈️', name: 'Vielfliegender', pct: 10, color: 'var(--accent)' },
    { icon: '🌿', name: 'Natur-Wanderer', pct: 8, color: '#8BC34A' },
    { icon: '🎒', name: 'Backpacker', pct: 5, color: '#795548' },
  ];

  const countries = [
    { flag: '🇨🇭', name: 'Schweiz', pct: 45 },
    { flag: '🇪🇸', name: 'Spanien', pct: 28 },
    { flag: '🇩🇪', name: 'Deutschland', pct: 18 },
    { flag: '🇫🇷', name: 'Frankreich', pct: 9 },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('stats')}><IconBack /></button>
        <span className="topbar-title">Reise-DNA</span>
        <span style={{ width: 36 }} />
      </div>
      <div className="screen-content">
        {/* Top type */}
        <div className="card" style={{ background: 'linear-gradient(135deg, #0A2540, #00547a)', color: '#fff' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Dein Reise-Typ</div>
          <div style={{ fontSize: 36 }}>{types[0].icon}</div>
          <div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-heading)', marginTop: 4 }}>{types[0].name}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
            Du liebst Berge, Natur und alpine Abenteuer. Deine Reisen führen dich in die Höhe.
          </div>
          <div style={{ marginTop: 10, fontSize: 28, fontWeight: 800 }}>{types[0].pct}%</div>
        </div>

        {/* All types */}
        <div className="card">
          <div className="card-title">Alle Reise-Typen</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {types.map((t, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                  <span style={{ fontSize: 12, color: 'var(--text)' }}>{t.icon} {t.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: t.color }}>{t.pct}%</span>
                </div>
                <div className="pct-bar">
                  <div className="pct-fill" style={{ width: `${t.pct}%`, background: t.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Countries */}
        <div className="card">
          <div className="card-title">Länder-Fokus</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {countries.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{c.flag}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                    <span style={{ fontSize: 11, color: 'var(--text)' }}>{c.name}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)' }}>{c.pct}%</span>
                  </div>
                  <div className="pct-bar"><div className="pct-fill" style={{ width: `${c.pct}%` }} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transport */}
        <div className="card">
          <div className="card-title">Transport-Mix</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="tag teal">✈️ Flug 35%</span>
            <span className="tag">🚴 Rad 28%</span>
            <span className="tag blue">🚂 Zug 22%</span>
            <span className="tag">🚗 Auto 15%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
