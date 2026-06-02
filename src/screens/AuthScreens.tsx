import { useState } from 'react';
import TravelioLogo from '../components/TravelioLogo';
import { IconBack, IconEye, IconEyeOff, IconFingerprint } from '../components/Icons';
import type { Screen, User } from '../types';
import { COUNTRIES } from '../store';

interface Props {
  onNavigate: (s: Screen) => void;
  onLogin: (u: User) => void;
}

export function LoginScreen({ onNavigate, onLogin }: Props) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [showPw, setShowPw] = useState(false);

  const handleLogin = () => {
    const user: User = {
      id: '1', name: 'David Rutz Alvarez', email: email || 'david@travelio.app',
      homeAddress: 'Hauptstrasse 12', homeCity: 'Herzogenbuchsee', homeCountry: 'Schweiz',
      homeLat: 47.1925, homeLng: 7.7101,
      familySituation: 'family', children: 4, language: 'de',
      biometrics: true, gpsEnabled: true, photoVisibility: 'friends',
    };
    onLogin(user);
    onNavigate('stats');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('splash')}><IconBack /></button>
        <span className="topbar-title">Anmelden</span>
        <span style={{ width: 36 }} />
      </div>
      <div className="screen-content" style={{ justifyContent: 'center', paddingTop: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
          <TravelioLogo size={50} showText={false} />
        </div>
        <div className="inp-wrap">
          <label className="inp-label">E-Mail Adresse</label>
          <input className="inp" type="email" placeholder="deine@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="inp-wrap">
          <label className="inp-label">Passwort</label>
          <div className="inp-icon-wrap">
            <input className="inp" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={pw} onChange={e => setPw(e.target.value)} />
            <span className="inp-icon" onClick={() => setShowPw(!showPw)}>{showPw ? <IconEyeOff /> : <IconEye />}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right', fontSize: 11, color: 'var(--accent)', cursor: 'pointer', marginTop: -4 }}>Passwort vergessen?</div>
        <button className="btn-primary" style={{ marginTop: 8 }} onClick={handleLogin}>Anmelden</button>
        <div className="divider"><span>oder</span></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }} onClick={handleLogin}>
            <IconFingerprint size={18} /> Fingerprint
          </button>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }} onClick={handleLogin}>
            <span style={{ fontSize: 18 }}>👤</span> Gesicht
          </button>
        </div>
        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-3)' }}>
          Noch kein Konto?{' '}
          <span style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }} onClick={() => onNavigate('register')}>Registrieren</span>
        </div>
      </div>
    </div>
  );
}

export function RegisterScreen({ onNavigate, onLogin }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [street, setStreet] = useState('');
  const [plz, setPlz] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Schweiz');
  const [fam, setFam] = useState<'alone'|'couple'|'family'|'group'>('family');
  const [kids, setKids] = useState(0);

  const strength = pw.length === 0 ? 0 : pw.length < 6 ? 1 : pw.length < 10 ? 2 : 3;

  const handleRegister = () => {
    const user: User = {
      id: Date.now().toString(), name: name || 'Neuer Nutzer', email,
      homeAddress: street, homeCity: city, homeCountry: country,
      homeLat: 47.1925, homeLng: 7.7101,
      familySituation: fam, children: kids, language: 'de',
      biometrics: false, gpsEnabled: true, photoVisibility: 'friends',
    };
    onLogin(user);
    onNavigate('stats');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => onNavigate('splash')}><IconBack /></button>
        <span className="topbar-title">Konto erstellen</span>
        <span style={{ width: 36 }} />
      </div>
      <div className="screen-content">
        <div className="inp-wrap">
          <label className="inp-label">Vollständiger Name</label>
          <input className="inp" placeholder="Max Mustermann" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="inp-wrap">
          <label className="inp-label">E-Mail Adresse</label>
          <input className="inp" type="email" placeholder="deine@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="inp-wrap">
          <label className="inp-label">Passwort</label>
          <div className="inp-icon-wrap">
            <input className="inp" type={showPw ? 'text' : 'password'} placeholder="Min. 8 Zeichen" value={pw} onChange={e => setPw(e.target.value)} />
            <span className="inp-icon" onClick={() => setShowPw(!showPw)}>{showPw ? <IconEyeOff /> : <IconEye />}</span>
          </div>
          <div className="strength-bar">
            <div className={strength >= 1 ? (strength === 1 ? 'weak' : strength === 2 ? 'medium' : 'strong') : ''} />
            <div className={strength >= 2 ? (strength === 2 ? 'medium' : 'strong') : ''} />
            <div className={strength >= 3 ? 'strong' : ''} />
          </div>
          {pw.length > 0 && <div style={{ fontSize: 10, color: strength === 1 ? 'var(--red)' : strength === 2 ? '#FF9800' : 'var(--green)' }}>
            {strength === 1 ? 'Schwach' : strength === 2 ? 'Mittel — Sonderzeichen empfohlen' : 'Stark ✓'}
          </div>}
        </div>
        <div className="inp-wrap">
          <label className="inp-label">Passwort bestätigen</label>
          <input className="inp" type="password" placeholder="••••••••" value={pw2} onChange={e => setPw2(e.target.value)} />
          {pw2.length > 0 && pw !== pw2 && <div style={{ fontSize: 10, color: 'var(--red)' }}>Passwörter stimmen nicht überein</div>}
        </div>

        <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>Heimatadresse</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Wird für Distanzberechnung benötigt</div>

        <div className="inp-wrap">
          <label className="inp-label">Strasse & Hausnummer</label>
          <input className="inp" placeholder="Hauptstrasse 12" value={street} onChange={e => setStreet(e.target.value)} />
        </div>
        <div className="inp-row">
          <div className="inp-wrap" style={{ flex: '0 0 90px' }}>
            <label className="inp-label">PLZ</label>
            <input className="inp" placeholder="3000" value={plz} onChange={e => setPlz(e.target.value)} />
          </div>
          <div className="inp-wrap" style={{ flex: 1 }}>
            <label className="inp-label">Ort</label>
            <input className="inp" placeholder="Bern" value={city} onChange={e => setCity(e.target.value)} />
          </div>
        </div>
        <div className="inp-wrap">
          <label className="inp-label">Land</label>
          <select className="inp country-select" value={country} onChange={e => setCountry(e.target.value)}>
            {COUNTRIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>Reise-Situation</div>
        <div className="fam-grid">
          {([['alone','👤','Alleine'],['couple','❤️','Zu zweit'],['family','👨‍👩‍👧‍👦','Familie'],['group','👥','Gruppe']] as const).map(([v,icon,label]) => (
            <button key={v} className={`fam-opt ${fam===v?'sel':''}`} onClick={() => setFam(v)}>
              <span style={{ fontSize: 20 }}>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
        {fam === 'family' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Anzahl Kinder</span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button onClick={() => setKids(k => Math.max(0,k-1))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 16 }}>-</button>
              <span style={{ fontSize: 16, fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{kids}</span>
              <button onClick={() => setKids(k => k+1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 16 }}>+</button>
            </div>
          </div>
        )}

        <button className="btn-primary" style={{ marginTop: 8 }} onClick={handleRegister}>Konto erstellen</button>
        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-3)' }}>
          Bereits registriert?{' '}
          <span style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }} onClick={() => onNavigate('login')}>Anmelden</span>
        </div>
      </div>
    </div>
  );
}
