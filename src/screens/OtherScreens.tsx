import { useState } from 'react';
import { IconBack, IconSend, IconSparkle, IconUserPlus, IconShield, IconPlus, IconTrash, IconLogout, IconFingerprint, IconGPS, IconHome, IconFlag, IconEdit } from '../components/Icons';
import type { Screen, User, Place, Friend, Trip, ChatMessage } from '../types';
import { LANGUAGES } from '../store';

// ══════════════════════════════════════════
// AI CHAT
// ══════════════════════════════════════════
interface AIChatProps { user: User | null; places: Place[]; onNavigate: (s: Screen) => void; }

export function AIChatScreen({ user, places, onNavigate }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'ai', timestamp: new Date(), text: `Hallo ${user?.name.split(' ')[0] || 'Reisender'}! 👋 Ich kenne deine Reise-DNA — du liebst Berge & Natur (38%) und reist ${user?.familySituation === 'family' ? `als Familie mit ${user.children} Kindern` : 'gerne'}. Was möchtest du wissen?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const quickSuggestions = [
    'Was gibt es in der Nähe?',
    'Restaurants für Familien',
    'Nächste Reise planen',
    'Ähnliche Orte zu Lissabon',
  ];

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text, timestamp: new Date() };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setLoading(true);

    // Mock AI response
    await new Promise(r => setTimeout(r, 1200));
    const responses: Record<string, string> = {
      'Was gibt es in der Nähe?': '📍 Basierend auf deinem aktuellen Standort empfehle ich:\n\n🏔 **Jungfrau Region** — 1.5h von Bern, perfekt für Familien mit Kindern\n🌊 **Murtensee** — 45 Min, kinderfreundlich\n🍽 **Bern Altstadt** — UNESCO Welterbe, tolle Restaurants',
      'Restaurants für Familien': '🍽 Für eure Familie (2 Erw. + 4 Kinder) empfehle ich:\n\n🇨🇭 **Mühle Hunziken** — Kinderspielplatz, grosse Portionen\n🍕 **Pizzeria da Mario** — Familienfreundlich, günstig\n🥩 **Gasthof Kreuz** — Schweizer Küche, Kindermenü',
      'Nächste Reise planen': '✈️ Basierend auf deiner DNA (38% Berge, 22% Strand):\n\n🏔 **Slowenien** — Triglav Nationalpark, ideal für Familie\n🏖 **Kroatien** — Adria Küste, Kinder lieben es\n🌿 **Schwarzwald** — Ähnlich wie deine letzten Reisen',
    };
    const aiText = responses[text] || `Gute Frage! Basierend auf deinen ${places.length} besuchten Orten und deiner Reise-DNA empfehle ich dir Destinationen die zu deinem Stil passen. Welche Region interessiert dich — Berge, Strand oder Stadt? 🗺️`;
    setMessages(m => [...m, { id: (Date.now()+1).toString(), role: 'ai', text: aiText, timestamp: new Date() }]);
    setLoading(false);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <div>
          <div className="topbar-title">AI Reiseassistent</div>
          <div style={{ fontSize: 10, color: 'var(--text-3)' }}>Basiert auf deiner Reise-DNA</div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconSparkle size={18} color="#00D2FF" />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column' }}>
        {messages.map((m, i) => (
          <div key={m.id} className={`chat-bubble ${m.role === 'ai' ? 'chat-ai' : 'chat-user'}`}
            style={{ whiteSpace: 'pre-line' }}>
            {m.text}
            {m.role === 'ai' && i === 0 && (
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 10 }}>
                {quickSuggestions.map(s => (
                  <button key={s} onClick={() => sendMessage(s)} style={{
                    fontSize: 10, padding: '5px 10px', borderRadius: 20,
                    border: '1px solid var(--border)', background: 'var(--bg)',
                    color: 'var(--text-2)', cursor: 'pointer'
                  }}>{s}</button>
                ))}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="chat-bubble chat-ai" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <span style={{ animation: 'pulse 1s infinite', animationDelay: '0s' }}>●</span>
            <span style={{ animation: 'pulse 1s infinite', animationDelay: '0.2s' }}>●</span>
            <span style={{ animation: 'pulse 1s infinite', animationDelay: '0.4s' }}>●</span>
          </div>
        )}
      </div>

      <div style={{ padding: '8px 12px 12px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0, background: 'var(--bg)' }}>
        <input className="inp" style={{ flex: 1, margin: 0 }} placeholder="Frage stellen..."
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage(input)} />
        <button onClick={() => sendMessage(input)} style={{
          width: 40, height: 40, borderRadius: '50%', background: 'var(--text)',
          border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
        }}><IconSend size={16} color="#fff" /></button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// TRAVELITOS
// ══════════════════════════════════════════
interface TravelitosProps { friends: Friend[]; onNavigate: (s: Screen) => void; onUpdateFriends: (f: Friend[]) => void; }

export function TravelitosScreen({ friends, onNavigate, onUpdateFriends }: TravelitosProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');

  const addFriend = () => {
    if (!newName.trim()) return;
    const colors = ['#0A2540','#00B4A0','#FF7043','#0A6EBD','#9C27B0'];
    const newFriend: Friend = {
      id: Date.now().toString(),
      name: newName,
      initials: newName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2),
      avatarColor: colors[friends.length % colors.length],
      relationship: 'acquaintance',
      isLive: false,
      privacy: { canSeeLive: false, canSeeRoutes: false, canSeePOIs: false, canSeePhoto: false }
    };
    onUpdateFriends([...friends, newFriend]);
    setNewName('');
    setShowAdd(false);
  };

  const removeFriend = (id: string) => onUpdateFriends(friends.filter(f => f.id !== id));

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <span className="topbar-title">Travelitos</span>
        <button className="icon-btn" onClick={() => setShowAdd(!showAdd)}><IconUserPlus size={18} /></button>
      </div>
      <div className="screen-content">
        {showAdd && (
          <div className="card fade-in">
            <div className="card-title">Freund hinzufügen</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input className="inp" style={{ flex: 1 }} placeholder="Name eingeben..." value={newName} onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && addFriend()} />
              <button className="btn-primary" style={{ width: 'auto', padding: '0 16px' }} onClick={addFriend}>+</button>
            </div>
          </div>
        )}

        {friends.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--text-3)' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>👥</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-2)', marginBottom: 8 }}>Noch keine Travelitos</div>
            <div style={{ fontSize: 12, lineHeight: 1.6 }}>Füge Freunde hinzu um ihre Reisen zu sehen und deine zu teilen.</div>
            <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => setShowAdd(true)}>
              Ersten Freund hinzufügen
            </button>
          </div>
        ) : (
          <div className="card">
            {friends.map(f => (
              <div key={f.id} className="friend-item">
                <div className="avatar" style={{ width: 38, height: 38, background: f.avatarColor, fontSize: 13 }}>{f.initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{f.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-3)' }}>
                    {f.relationship === 'friend' ? 'Freund' : 'Bekannter'}
                  </div>
                </div>
                <span className={`tag ${f.relationship === 'friend' ? 'teal' : ''}`} style={{ fontSize: 9 }}>
                  {f.relationship === 'friend' ? 'Freund' : 'Bekannt'}
                </span>
                <button onClick={() => removeFriend(f.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', marginLeft: 4 }}>
                  <IconTrash size={15} color="var(--text-3)" />
                </button>
              </div>
            ))}
          </div>
        )}

        {friends.length > 0 && (
          <>
            <div className="card">
              <div className="card-title">Schnell-Einstellungen</div>
              {[['Freunde sehen Routen', true], ['Bekannte sehen nur Orte', true], ['Öffentlich — nur Länder', false]].map(([label, on], i) => (
                <div key={i} className="setting-row">
                  <span className="setting-label">{label as string}</span>
                  <button className={`toggle ${on ? 'on' : ''}`} />
                </div>
              ))}
            </div>
            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }} onClick={() => onNavigate('privacy')}>
              <IconShield size={16} /> Detaillierte Privatsphäre
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// PRIVACY
// ══════════════════════════════════════════
interface PrivacyProps { friends: Friend[]; onNavigate: (s: Screen) => void; }

export function PrivacyScreen({ friends, onNavigate }: PrivacyProps) {
  const [states, setStates] = useState<Record<string, Record<string, boolean>>>({});

  const toggle = (id: string, key: string) => {
    setStates(s => ({ ...s, [id]: { ...(s[id] || {}), [key]: !(s[id]?.[key] ?? true) } }));
  };

  const isOn = (id: string, key: string, def: boolean) => states[id]?.[key] ?? def;

  const publicDefaults: Record<string, boolean> = { live: false, routes: false, places: true, photo: false };
  const friendDefaults: Record<string, boolean> = { live: true, routes: true, places: true, photo: true };
  const acquaintanceDefaults: Record<string, boolean> = { live: false, routes: false, places: true, photo: false };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('travelitos')}><IconBack /></button>
        <span className="topbar-title">Privatsphäre</span>
        <span style={{ width: 36 }} />
      </div>
      <div className="screen-content">
        {friends.map(f => {
          const defs = f.relationship === 'friend' ? friendDefaults : acquaintanceDefaults;
          return (
            <div key={f.id} className="card">
              <div className="card-title">{f.name} — {f.relationship === 'friend' ? 'Freund' : 'Bekannter'}</div>
              {[['live','Live-Standort sehen'],['routes','Routen sehen'],['places','Orte & POIs sehen'],['photo','Echtes Foto sehen']].map(([k, label]) => (
                <div key={k} className="setting-row">
                  <span className="setting-label">{label}</span>
                  <button className={`toggle ${isOn(f.id, k, defs[k]) ? 'on' : ''}`} onClick={() => toggle(f.id, k)} />
                </div>
              ))}
            </div>
          );
        })}
        <div className="card">
          <div className="card-title">Öffentlich / Alle</div>
          {[['live','Live-Standort',false],['routes','Routen',false],['places','Besuchte Länder',true],['photo','Profilfoto',false]].map(([k,label,def]) => (
            <div key={k as string} className="setting-row">
              <span className="setting-label">{label as string}</span>
              <button className={`toggle ${isOn('public', k as string, def as boolean) ? 'on' : ''}`} onClick={() => toggle('public', k as string)} />
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">Mein Foto sichtbar für</div>
          {[['all','Alle'],['friends','Nur Freunde'],['none','Niemand (nur Avatar)']].map(([v,l]) => (
            <div key={v} className="setting-row">
              <span className="setting-label">{l}</span>
              <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--accent)', background: v === 'friends' ? 'var(--accent)' : 'transparent' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// ROUTE TIMELINE
// ══════════════════════════════════════════
interface RouteProps { places: Place[]; onNavigate: (s: Screen) => void; }

export function RouteScreen({ places, onNavigate }: RouteProps) {
  const [activeRoute, setActiveRoute] = useState('t1');
  const sorted = [...places].sort((a, b) => a.arrivalDate.localeCompare(b.arrivalDate));
  const dotColor = (type: string) => type === 'home' ? 'var(--green)' : type === 'destination' ? 'var(--orange)' : 'var(--blue)';
  const transportEmoji: Record<string, string> = { flight: '✈️', train: '🚂', car: '🚗', bike: '🚴', bus: '🚌', ship: '⛴️', walk: '🚶', moto: '🏍️' };

  // Check for multi-route stops
  const multiRouteStop = sorted.find(p => p.type === 'stopover');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('map')}><IconBack /></button>
        <span className="topbar-title">Lissabon-Reise</span>
        <span style={{ width: 36 }} />
      </div>

      {multiRouteStop && (
        <div style={{ background: 'rgba(255,112,67,0.1)', borderBottom: '1px solid rgba(255,112,67,0.3)', padding: '6px 16px', fontSize: 10, color: 'var(--orange)', flexShrink: 0 }}>
          ⚠️ {multiRouteStop.name} ist Zwischenort in 2 Routen:
        </div>
      )}

      {multiRouteStop && (
        <div style={{ padding: '6px 12px', display: 'flex', gap: 6, flexShrink: 0, borderBottom: '1px solid var(--border)' }}>
          {['Lissabon-Trip','Schwarzwald-Trip'].map((r, i) => (
            <button key={r} onClick={() => setActiveRoute(r)} style={{
              fontSize: 10, padding: '5px 12px', borderRadius: 20,
              border: activeRoute === r ? 'none' : '1px solid var(--border)',
              background: activeRoute === r ? 'var(--text)' : 'var(--card)',
              color: activeRoute === r ? '#fff' : 'var(--text-2)', cursor: 'pointer'
            }}>{r}</button>
          ))}
        </div>
      )}

      <div className="screen-content">
        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Juni 2025 · 10 Tage · Familie 2+4</div>
        <div style={{ position: 'relative' }}>
          {sorted.map((place, i) => (
            <div key={place.id} className="timeline-item">
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div className="tl-dot" style={{ color: dotColor(place.type), background: dotColor(place.type) }} />
                {i < sorted.length - 1 && <div className="tl-line" />}
              </div>
              <div className="tl-card" style={{ borderColor: dotColor(place.type) + '60' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>
                    {place.name} {place.countryFlag}
                  </span>
                  <span style={{
                    fontSize: 9, padding: '2px 7px', borderRadius: 10, fontWeight: 600,
                    background: dotColor(place.type) + '20', color: dotColor(place.type)
                  }}>
                    {place.type === 'home' ? 'Heimat' : place.type === 'destination' ? 'Zielort' : 'Zwischenort'}
                  </span>
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 4, display: 'flex', gap: 8 }}>
                  {place.nights > 0 && <span>🌙 {place.nights} Nächte</span>}
                  {i < sorted.length - 1 && <span className="tag teal" style={{ fontSize: 9 }}>{transportEmoji[sorted[i+1]?.transport]} {sorted[i+1]?.transport}</span>}
                </div>
                {place.pois.length > 0 && (
                  <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 4 }}>📍 {place.pois.length} POIs</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// ADD PLACE
// ══════════════════════════════════════════
interface AddPlaceProps { onNavigate: (s: Screen) => void; onAddPlace: (p: any) => void; }

export function AddPlaceScreen({ onNavigate, onAddPlace }: AddPlaceProps) {
  const [city, setCity] = useState('');
  const [type, setType] = useState<'destination'|'stopover'>('destination');
  const [transport, setTransport] = useState('flight');
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [envs, setEnvs] = useState<string[]>([]);
  const [rating, setRating] = useState(0);

  const transports = [
    { id: 'flight', label: 'Flug', emoji: '✈️' },
    { id: 'train', label: 'Zug', emoji: '🚂' },
    { id: 'car', label: 'Auto', emoji: '🚗' },
    { id: 'bus', label: 'Bus', emoji: '🚌' },
    { id: 'bike', label: 'Fahrrad', emoji: '🚴' },
    { id: 'ship', label: 'Schiff', emoji: '⛴️' },
    { id: 'walk', label: 'Zu Fuss', emoji: '🚶' },
    { id: 'moto', label: 'Moto', emoji: '🏍️' },
  ];

  const environments = [
    { id: 'mountain', label: 'Berge', emoji: '🏔' },
    { id: 'beach', label: 'Strand', emoji: '🏖' },
    { id: 'city', label: 'Stadt', emoji: '🏙' },
    { id: 'nature', label: 'Natur', emoji: '🌿' },
    { id: 'culture', label: 'Kultur', emoji: '🏛' },
  ];

  const toggleEnv = (id: string) => setEnvs(e => e.includes(id) ? e.filter(x => x !== id) : [...e, id]);

  const save = () => {
    onAddPlace({ city, type, transport, arrival, departure, envs });
    onNavigate('map');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('map')}><IconBack /></button>
        <span className="topbar-title">Ort hinzufügen</span>
        <span style={{ width: 36 }} />
      </div>
      <div className="screen-content">
        <div className="inp-wrap">
          <label className="inp-label">Stadt / Ort</label>
          <input className="inp" placeholder="z.B. Lissabon, Barcelona..." value={city} onChange={e => setCity(e.target.value)} />
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Ortstyp</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setType('destination')} className={`pill-opt ${type==='destination'?'sel':''}`} style={{ flex: 1, textAlign: 'center' }}>🎯 Zielort</button>
            <button onClick={() => setType('stopover')} className={`pill-opt ${type==='stopover'?'sel':''}`} style={{ flex: 1, textAlign: 'center' }}>🔵 Zwischenort</button>
          </div>
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Transport</div>
          <div className="transport-grid">
            {transports.map(t => (
              <button key={t.id} className={`transport-opt ${transport===t.id?'sel':''}`} onClick={() => setTransport(t.id)}>
                <span style={{ fontSize: 20 }}>{t.emoji}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Datum</div>
          <div className="inp-row">
            <div className="inp-wrap" style={{ flex: 1 }}>
              <label className="inp-label">Anreise</label>
              <input className="inp" type="date" value={arrival} onChange={e => setArrival(e.target.value)} />
            </div>
            <div className="inp-wrap" style={{ flex: 1 }}>
              <label className="inp-label">Abreise</label>
              <input className="inp" type="date" value={departure} onChange={e => setDeparture(e.target.value)} />
            </div>
          </div>
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Umgebung</div>
          <div className="pill-opts">
            {environments.map(e => (
              <button key={e.id} className={`pill-opt ${envs.includes(e.id)?'sel':''}`} onClick={() => toggleEnv(e.id)}>
                {e.emoji} {e.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Fotos</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{ height: 70, borderRadius: 10, background: 'var(--bg)', border: '1.5px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-3)', fontSize: 24 }}>+</div>
            ))}
          </div>
        </div>

        <button className="btn-primary" onClick={save} disabled={!city}>Ort speichern</button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// TRIPS LIST
// ══════════════════════════════════════════
interface TripsProps { trips: Trip[]; onNavigate: (s: Screen) => void; }

export function TripsScreen({ trips, onNavigate }: TripsProps) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('map')}><IconBack /></button>
        <span className="topbar-title">Meine Reisen</span>
        <button className="icon-btn" onClick={() => onNavigate('trip-planner')}><IconPlus size={18} /></button>
      </div>
      <div className="screen-content">
        {trips.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-3)' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🗺️</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-2)', marginBottom: 8 }}>Noch keine Reisen</div>
            <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => onNavigate('trip-planner')}>Erste Reise planen</button>
          </div>
        ) : trips.map(trip => (
          <div key={trip.id} className="trip-card" onClick={() => onNavigate('route')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-heading)' }}>{trip.name}</div>
              <span className={`tag ${trip.status === 'past' ? '' : trip.status === 'active' ? 'teal' : 'blue'}`} style={{ fontSize: 9 }}>
                {trip.status === 'past' ? 'Abgeschlossen' : trip.status === 'active' ? 'Aktiv' : 'Geplant'}
              </span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>{trip.startDate} → {trip.endDate}</div>
            <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
              {[...new Set(trip.stops.map(s => s.countryFlag))].map((f, i) => <span key={i} style={{ fontSize: 18 }}>{f}</span>)}
            </div>
          </div>
        ))}
        <button className="btn-secondary" onClick={() => onNavigate('trip-planner')}>
          + Neue Reise planen
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// TRIP PLANNER
// ══════════════════════════════════════════
interface TripPlannerProps { user: User | null; onNavigate: (s: Screen) => void; onSaveTrip: (t: Trip) => void; }

export function TripPlannerScreen({ user, onNavigate, onSaveTrip }: TripPlannerProps) {
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [party, setParty] = useState(user?.familySituation || 'family');
  const [kids, setKids] = useState(user?.children || 0);
  const [style, setStyle] = useState<string[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [stops, setStops] = useState<{city:string, type:string, transport:string, nights:number}[]>([]);

  const addStop = () => setStops(s => [...s, { city: '', type: 'destination', transport: 'flight', nights: 1 }]);
  const removeStop = (i: number) => setStops(s => s.filter((_, idx) => idx !== i));

  const save = () => {
    const trip: Trip = {
      id: Date.now().toString(), name: name || destination,
      startDate, endDate,
      stops: stops.map((s, i) => ({
        id: `stop-${i}`, name: s.city, country: '', countryFlag: '🌍',
        type: s.type as any, transport: s.transport as any,
        arrivalDate: startDate, departureDate: endDate, nights: s.nights,
        lat: 0, lng: 0, environment: [], photos: [], pois: [], tripId: Date.now().toString()
      })),
      party: party as any, children: kids,
      style: style as any, status: 'planned'
    };
    onSaveTrip(trip);
    onNavigate('trips');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('trips')}><IconBack /></button>
        <span className="topbar-title">Reise planen</span>
        <span style={{ width: 36 }} />
      </div>
      <div className="screen-content">
        <div className="inp-wrap">
          <label className="inp-label">Reisename</label>
          <input className="inp" placeholder="z.B. Sommer in Portugal" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="inp-wrap">
          <label className="inp-label">Hauptziel</label>
          <input className="inp" placeholder="z.B. Lissabon" value={destination} onChange={e => setDestination(e.target.value)} />
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Wer reist mit?</div>
          <div style={{ fontSize: 10, color: 'var(--text-3)', marginBottom: 6 }}>Aus Profil — hier anpassbar</div>
          <div className="fam-grid">
            {([['alone','👤','Alleine'],['couple','❤️','Zu zweit'],['family','👨‍👩‍👧‍👦','Familie'],['group','👥','Gruppe']] as const).map(([v,icon,label]) => (
              <button key={v} className={`fam-opt ${party===v?'sel':''}`} onClick={() => setParty(v)}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
          {party === 'family' && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
              <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Kinder</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button onClick={() => setKids(k => Math.max(0,k-1))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer' }}>-</button>
                <span style={{ fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{kids}</span>
                <button onClick={() => setKids(k => k+1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer' }}>+</button>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Reisestil</div>
          <div className="pill-opts">
            {[['mountain','🏔 Natur'],['beach','🏖 Strand'],['city','🏙 Stadt'],['culture','🏛 Kultur'],['nature','🌿 Abenteuer']].map(([v,l]) => (
              <button key={v} className={`pill-opt ${style.includes(v)?'sel':''}`} onClick={() => setStyle(s => s.includes(v) ? s.filter(x=>x!==v) : [...s,v])}>{l}</button>
            ))}
          </div>
        </div>

        <div>
          <div className="section-hdr" style={{ marginBottom: 8 }}>Reisedaten</div>
          <div className="inp-row">
            <div className="inp-wrap" style={{ flex: 1 }}>
              <label className="inp-label">Von</label>
              <input className="inp" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>
            <div className="inp-wrap" style={{ flex: 1 }}>
              <label className="inp-label">Bis</label>
              <input className="inp" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
            </div>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div className="section-hdr">Stopps</div>
            <button onClick={addStop} style={{ fontSize: 11, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>+ Stopp hinzufügen</button>
          </div>
          {stops.map((stop, i) => (
            <div key={i} className="card" style={{ marginBottom: 8, padding: '10px 12px' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input className="inp" style={{ flex: 1, margin: 0 }} placeholder="Stadt..." value={stop.city} onChange={e => setStops(s => s.map((x,j) => j===i ? {...x, city: e.target.value} : x))} />
                <button onClick={() => removeStop(i)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><IconTrash size={16} color="var(--text-3)" /></button>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                {['flight','train','car','bus','bike'].map(t => (
                  <button key={t} onClick={() => setStops(s => s.map((x,j) => j===i ? {...x, transport: t} : x))} style={{
                    padding: '4px 8px', borderRadius: 8, border: '1px solid var(--border)',
                    background: stop.transport === t ? 'var(--text)' : 'var(--card)',
                    color: stop.transport === t ? '#fff' : 'var(--text-2)', cursor: 'pointer', fontSize: 12
                  }}>{t === 'flight' ? '✈️' : t === 'train' ? '🚂' : t === 'car' ? '🚗' : t === 'bus' ? '🚌' : '🚴'}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button className="btn-primary" onClick={() => { save(); onNavigate('ai-chat'); }} style={{ background: 'linear-gradient(135deg, #0A2540, #00547a)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <IconSparkle size={16} color="#00D2FF" /> AI Reisevorschläge generieren
        </button>
        <button className="btn-secondary" onClick={save}>Reise speichern</button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// PROFILE
// ══════════════════════════════════════════
interface ProfileProps { user: User | null; onNavigate: (s: Screen) => void; onLogout: () => void; onUpdateUser: (u: User) => void; }

export function ProfileScreen({ user, onNavigate, onLogout, onUpdateUser }: ProfileProps) {
  const [lang, setLang] = useState(user?.language || 'de');
  const [gps, setGps] = useState(user?.gpsEnabled ?? true);
  const [fam, setFam] = useState(user?.familySituation || 'family');
  const [kids, setKids] = useState(user?.children || 0);

  const firstName = user?.name.split(' ')[0] || '';
  const initials = user?.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || 'DR';

  const travelType = '🏔 Alpiner Entdecker';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="profile-header">
        <div className="avatar" style={{ width: 46, height: 46, fontSize: 16 }}>{initials}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-heading)' }}>{user?.name || 'Gast'}</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{user?.email}</div>
          <span className="tag teal" style={{ fontSize: 9, marginTop: 4, display: 'inline-flex' }}>{travelType}</span>
        </div>
        <button className="icon-btn"><IconEdit size={16} /></button>
      </div>

      <div className="screen-content">
        {/* Family */}
        <div className="card">
          <div className="card-title">Reise-Situation</div>
          <div className="fam-grid" style={{ marginBottom: 10 }}>
            {([['alone','👤','Alleine'],['couple','❤️','Zu zweit'],['family','👨‍👩‍👧‍👦','Familie'],['group','👥','Gruppe']] as const).map(([v,icon,label]) => (
              <button key={v} className={`fam-opt ${fam===v?'sel':''}`} onClick={() => setFam(v)}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
          {fam === 'family' && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Anzahl Kinder</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button onClick={() => setKids(k => Math.max(0,k-1))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer' }}>-</button>
                <span style={{ fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{kids}</span>
                <button onClick={() => setKids(k => k+1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer' }}>+</button>
              </div>
            </div>
          )}
        </div>

        {/* Address */}
        <div className="card">
          <div className="card-title">Heimatadresse</div>
          <div className="setting-row">
            <span className="setting-label"><IconHome size={14} /> Adresse</span>
            <span className="setting-val">{user?.homeAddress}, {user?.homeCity}</span>
          </div>
          <div className="setting-row">
            <span className="setting-label"><IconFlag size={14} /> Land</span>
            <span className="setting-val">🇨🇭 {user?.homeCountry}</span>
          </div>
          <div className="setting-row" style={{ borderBottom: 'none' }}>
            <span className="setting-label">Koordinaten</span>
            <span className="setting-val" style={{ color: 'var(--green)' }}>Gespeichert ✓</span>
          </div>
        </div>

        {/* Language */}
        <div className="card">
          <div className="card-title">Sprache</div>
          <select className="inp country-select" value={lang} onChange={e => setLang(e.target.value)}>
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>

        {/* Security */}
        <div className="card">
          <div className="card-title">Sicherheit & Tracking</div>
          <div className="setting-row">
            <span className="setting-label"><IconFingerprint size={14} /> Biometrie</span>
            <span className="setting-val" style={{ color: 'var(--green)' }}>Aktiv</span>
          </div>
          <div className="setting-row">
            <span className="setting-label"><IconGPS size={14} /> GPS Live</span>
            <button className={`toggle ${gps ? 'on' : ''}`} onClick={() => setGps(!gps)} />
          </div>
          <div className="setting-row" style={{ borderBottom: 'none' }}>
            <span className="setting-label"><IconShield size={14} /> Privatsphäre</span>
            <button style={{ fontSize: 11, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => onNavigate('privacy')}>Einstellungen →</button>
          </div>
        </div>

        <button className="btn-secondary" style={{ color: 'var(--red)', borderColor: 'rgba(211,47,47,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }} onClick={onLogout}>
          <IconLogout size={16} color="var(--red)" /> Abmelden
        </button>
      </div>
    </div>
  );
}
