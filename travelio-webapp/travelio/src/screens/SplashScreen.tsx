import { useState, useEffect } from 'react';
import TravelioLogo from '../components/TravelioLogo';
import { GREETINGS } from '../store';
import type { Screen } from '../types';

interface Props { onNavigate: (s: Screen) => void; }

export default function SplashScreen({ onNavigate }: Props) {
  const [greetIdx, setGreetIdx] = useState(0);
  const [greetVisible, setGreetVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreetVisible(false);
      setTimeout(() => { setGreetIdx(i => (i + 1) % GREETINGS.length); setGreetVisible(true); }, 400);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 24px', background: 'var(--bg)' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <TravelioLogo size={80} showText showTagline />
        <div className="greeting-wrap" style={{ marginTop: 8 }}>
          <div className="greeting-text" style={{ opacity: greetVisible ? 1 : 0, transition: 'opacity 0.4s ease', fontSize: 20 }}>
            {GREETINGS[greetIdx].text}
          </div>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', textAlign: 'center', maxWidth: 220, lineHeight: 1.6 }}>
          Verfolge jede Reise. Entdecke dich selbst.
        </div>
      </div>

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 16 }}>
        <button className="btn-primary" onClick={() => onNavigate('register')}>
          Konto erstellen
        </button>
        <button className="btn-secondary" onClick={() => onNavigate('login')}>
          Anmelden
        </button>
        <button className="btn-ghost" onClick={() => onNavigate('stats')}>
          Demo ansehen
        </button>
      </div>
    </div>
  );
}
