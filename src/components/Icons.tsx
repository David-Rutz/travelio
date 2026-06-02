interface IconProps {
  size?: number;
  color?: string;
  active?: boolean;
}

const base = (color: string, active: boolean) =>
  active ? 'url(#iconGrad)' : color;

function GradDef() {
  return (
    <defs>
      <linearGradient id="iconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00D2FF"/>
        <stop offset="100%" stopColor="#A7F3D0"/>
      </linearGradient>
    </defs>
  );
}

export function IconStats({ size=24, color='currentColor', active=false }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={base(color,active)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <GradDef/>
    <rect x="3" y="12" width="4" height="9" rx="1"/>
    <rect x="10" y="7" width="4" height="14" rx="1"/>
    <rect x="17" y="3" width="4" height="18" rx="1"/>
  </svg>;
}

export function IconMap({ size=24, color='currentColor', active=false }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={base(color,active)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <GradDef/>
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
    <path d="M10 9.5C10 8.4 10.9 7.5 12 7.5s2 .9 2 2-.9 2-2 2-2-.9-2-2z" fill={active ? 'none' : 'none'}/>
    <path d="M9.5 9c0 1.38 1.12 2.5 2.5 2.5S14.5 10.38 14.5 9 13.38 6.5 12 6.5 9.5 7.62 9.5 9z"/>
  </svg>;
}

export function IconAI({ size=24, color='currentColor', active=false }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={base(color,active)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <GradDef/>
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
    <path d="M9 9l1.5 1.5L13 8" strokeWidth="1.5"/>
    <circle cx="16" cy="9" r="1" fill={base(color,active)} stroke="none"/>
  </svg>;
}

export function IconFriends({ size=24, color='currentColor', active=false }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={base(color,active)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <GradDef/>
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87"/>
    <path d="M16 3.13a4 4 0 010 7.75"/>
  </svg>;
}

export function IconProfile({ size=24, color='currentColor', active=false }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={base(color,active)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <GradDef/>
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>;
}

export function IconPlane({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
  </svg>;
}

export function IconTrain({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="3" width="16" height="13" rx="3"/>
    <path d="M4 11h16"/>
    <path d="M8 19l-2 2M16 19l2 2M12 16v3"/>
    <circle cx="8.5" cy="14.5" r="1" fill={color} stroke="none"/>
    <circle cx="15.5" cy="14.5" r="1" fill={color} stroke="none"/>
  </svg>;
}

export function IconCar({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 17H3v-5l2-5h14l2 5v5h-2"/>
    <circle cx="7.5" cy="17.5" r="2.5"/>
    <circle cx="16.5" cy="17.5" r="2.5"/>
    <path d="M5 12h14"/>
  </svg>;
}

export function IconBike({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5.5" cy="17.5" r="3.5"/>
    <circle cx="18.5" cy="17.5" r="3.5"/>
    <path d="M15 6a1 1 0 100-2 1 1 0 000 2zM9.5 14l2-6 3 3 2-3"/>
    <path d="M5.5 14L9 9.5"/>
  </svg>;
}

export function IconBus({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6v6M3 7h18M3 12h18"/>
    <rect x="3" y="4" width="18" height="14" rx="2"/>
    <path d="M5 18v2M19 18v2"/>
    <circle cx="7.5" cy="15.5" r="1" fill={color} stroke="none"/>
    <circle cx="16.5" cy="15.5" r="1" fill={color} stroke="none"/>
  </svg>;
}

export function IconShip({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/>
    <path d="M19.38 13A17.14 17.14 0 0121 6.5H3a17 17 0 001.63 6.5"/>
    <path d="M12 2v4.5M8 6.5h8"/>
  </svg>;
}

export function IconWalk({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13" cy="4" r="2"/>
    <path d="M15 8l-2 7-3-4-3 5M9 21l2-6M15 21l-1-5"/>
  </svg>;
}

export function IconMountain({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 20l7-12 4 5 3-4 4 11H3z"/>
    <path d="M14 8l2-3"/>
  </svg>;
}

export function IconBeach({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 19H7M12 19V10"/>
    <path d="M12 10C12 10 7 8 6 4c4 0 7 3 7 3"/>
    <path d="M12 10c0 0 5-2 6-6-4 0-7 3-7 3"/>
    <path d="M3 19c1-1 3-1.5 4-1s2 1.5 3 1.5 2-.5 3-1.5 3-1 4 1"/>
  </svg>;
}

export function IconCity({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="10" width="6" height="12"/>
    <rect x="9" y="6" width="6" height="16"/>
    <rect x="16" y="13" width="6" height="9"/>
    <path d="M2 22h20"/>
  </svg>;
}

export function IconNature({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8 2 4 6 4 10c0 5 5 8 8 12 3-4 8-7 8-12 0-4-4-8-8-8z"/>
    <path d="M12 2v20"/>
  </svg>;
}

export function IconCulture({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21V10l9-7 9 7v11"/>
    <path d="M9 21V15h6v6"/>
    <path d="M3 10h18"/>
  </svg>;
}

export function IconRestaurant({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 2v7c0 1.66 1.34 3 3 3s3-1.34 3-3V2"/>
    <path d="M6 12v10"/>
    <path d="M21 2v10c0 1.66-1.34 3-3 3s-3-1.34-3-3V8.5"/>
    <path d="M18 12v10"/>
    <path d="M15 2v6"/>
  </svg>;
}

export function IconBar({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 22h8M12 11v11M3 3l6 8h6l6-8H3z"/>
  </svg>;
}

export function IconMuseum({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 9l10-7 10 7"/>
    <rect x="2" y="9" width="20" height="2"/>
    <path d="M5 11v8M19 11v8M2 19h20"/>
    <path d="M2 21h20"/>
  </svg>;
}

export function IconStar({ size=16, filled=false, color='#00D2FF' }: { size?: number; filled?: boolean; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>;
}

export function IconFingerprint({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 10a2 2 0 10.001 4.001A2 2 0 0012 10z"/>
    <path d="M12 2a10 10 0 00-6.88 17.19"/>
    <path d="M12 2a10 10 0 016.88 17.19"/>
    <path d="M8 16s1 2 4 2 4-2 4-2"/>
    <path d="M9 10c0-1.66 1.34-3 3-3s3 1.34 3 3"/>
  </svg>;
}

export function IconGPS({ size=24, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>
  </svg>;
}

export function IconSend({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>;
}

export function IconPlus({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>;
}

export function IconBack({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7"/>
  </svg>;
}

export function IconEdit({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>;
}

export function IconTrash({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
    <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
  </svg>;
}

export function IconLogout({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
  </svg>;
}

export function IconShield({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>;
}

export function IconEye({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>;
}

export function IconEyeOff({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>;
}

export function IconSparkle({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>
  </svg>;
}

export function IconRefresh({ size=18, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
  </svg>;
}

export function IconBell({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 01-3.46 0"/>
  </svg>;
}

export function IconRoute({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/>
    <path d="M12 19h4.5a3.5 3.5 0 000-7h-8a3.5 3.5 0 010-7H12"/>
  </svg>;
}

export function IconHome({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>;
}

export function IconUserPlus({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
    <circle cx="8.5" cy="7" r="4"/>
    <line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>
  </svg>;
}

export function IconCamera({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>;
}

export function IconFlag({ size=20, color='currentColor' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
    <line x1="4" y1="22" x2="4" y2="15"/>
  </svg>;
}
