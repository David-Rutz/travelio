interface LogoProps {
  size?: number;
  showText?: boolean;
  showTagline?: boolean;
  white?: boolean;
}

export default function TravelioLogo({ size = 60, showText = true, showTagline = false, white = false }: LogoProps) {
  const textColor = white ? '#fff' : '#0A2540';
  return (
    <div className="travelio-logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <svg width={size} height={size * 0.85} viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A2540"/>
            <stop offset="50%" stopColor="#00D2FF"/>
            <stop offset="100%" stopColor="#A7F3D0"/>
          </linearGradient>
          <linearGradient id="logoGradWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)"/>
            <stop offset="100%" stopColor="rgba(167,243,208,0.9)"/>
          </linearGradient>
        </defs>
        {/* Infinity T shape - top loop */}
        <path
          d="M25,28 C25,16 35,10 45,16 C55,22 60,32 60,32 C60,32 65,22 75,16 C85,10 95,16 95,28 C95,40 85,46 75,42 L60,90 L45,42 C35,46 25,40 25,28 Z"
          stroke={white ? 'url(#logoGradWhite)' : 'url(#logoGrad)'}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      {showText && (
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            fontSize: size * 0.42,
            color: textColor,
            letterSpacing: '0.5px',
            lineHeight: 1,
          }}>Travelio</div>
          {showTagline && (
            <div style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: size * 0.14,
              color: white ? 'rgba(255,255,255,0.6)' : '#7A8FA6',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginTop: 3,
            }}>Track. Remember.</div>
          )}
        </div>
      )}
    </div>
  );
}
