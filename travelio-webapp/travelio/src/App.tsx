import { useState } from 'react';
import type { Screen, User, Place, Trip, Friend } from './types';
import { DEMO_USER, DEMO_PLACES, DEMO_TRIPS, DEMO_FRIENDS } from './store';
import { IconStats, IconMap, IconAI, IconFriends, IconProfile } from './components/Icons';
import SplashScreen from './screens/SplashScreen';
import { LoginScreen, RegisterScreen } from './screens/AuthScreens';
import StatsScreen, { DNAScreen } from './screens/StatsScreen';
import MapScreen from './screens/MapScreen';
import {
  AIChatScreen, TravelitosScreen, PrivacyScreen, RouteScreen,
  AddPlaceScreen, TripsScreen, TripPlannerScreen, ProfileScreen
} from './screens/OtherScreens';

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [places, setPlaces] = useState<Place[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);

  const navigate = (s: Screen) => {
    if (s === 'stats' && !user) {
      setUser(DEMO_USER);
      setPlaces(DEMO_PLACES);
      setTrips(DEMO_TRIPS);
      setFriends(DEMO_FRIENDS);
      setIsDemo(true);
    }
    setScreen(s);
  };

  const handleLogin = (u: User) => {
    setUser(u);
    setPlaces(DEMO_PLACES);
    setTrips(DEMO_TRIPS);
    setFriends([]);
    setIsDemo(false);
  };

  const handleLogout = () => {
    setUser(null); setPlaces([]); setTrips([]); setFriends([]);
    setIsDemo(false); setScreen('splash');
  };

  const mainScreens: Screen[] = ['stats','dna','map','add-place','route','trips','trip-planner','ai-chat','travelitos','privacy','profile'];
  const showNav = mainScreens.includes(screen);

  const navItems = [
    { id: 'stats', Icon: IconStats, label: 'Stats' },
    { id: 'map', Icon: IconMap, label: 'Map' },
    { id: 'ai-chat', Icon: IconAI, label: 'AI Chat' },
    { id: 'travelitos', Icon: IconFriends, label: 'Friends' },
    { id: 'profile', Icon: IconProfile, label: 'Profil' },
  ];

  const activeNavItem =
    ['stats','dna'].includes(screen) ? 'stats' :
    ['map','add-place','route','trips','trip-planner'].includes(screen) ? 'map' :
    screen === 'ai-chat' ? 'ai-chat' :
    ['travelitos','privacy'].includes(screen) ? 'travelitos' :
    screen === 'profile' ? 'profile' : '';

  return (
    <div className="app">
      {screen === 'splash' && <SplashScreen onNavigate={navigate} />}
      {screen === 'login' && <LoginScreen onNavigate={navigate} onLogin={handleLogin} />}
      {screen === 'register' && <RegisterScreen onNavigate={navigate} onLogin={handleLogin} />}
      {screen === 'stats' && <StatsScreen user={user} places={places} isDemo={isDemo} onNavigate={navigate} />}
      {screen === 'dna' && <DNAScreen onNavigate={navigate} />}
      {screen === 'map' && <MapScreen places={places} onNavigate={navigate} />}
      {screen === 'add-place' && <AddPlaceScreen onNavigate={navigate} onAddPlace={(p) => console.log(p)} />}
      {screen === 'route' && <RouteScreen places={places} onNavigate={navigate} />}
      {screen === 'trips' && <TripsScreen trips={trips} onNavigate={navigate} />}
      {screen === 'trip-planner' && <TripPlannerScreen user={user} onNavigate={navigate} onSaveTrip={(t) => setTrips(prev => [...prev, t])} />}
      {screen === 'ai-chat' && <AIChatScreen user={user} places={places} onNavigate={navigate} />}
      {screen === 'travelitos' && <TravelitosScreen friends={friends} onNavigate={navigate} onUpdateFriends={setFriends} />}
      {screen === 'privacy' && <PrivacyScreen friends={friends} onNavigate={navigate} />}
      {screen === 'profile' && <ProfileScreen user={user} onNavigate={navigate} onLogout={handleLogout} onUpdateUser={setUser} />}

      {showNav && (
        <nav className="navbar">
          {navItems.map(({ id, Icon, label }) => {
            const active = activeNavItem === id;
            return (
              <button key={id} className={`nav-item ${active ? 'active' : ''}`} onClick={() => navigate(id as Screen)}>
                <div className={active ? 'nav-pill' : ''} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:2, padding: active ? '4px 12px' : '0' }}>
                  <Icon size={22} active={active} color={active ? '#fff' : 'var(--text-3)'} />
                  <span>{label}</span>
                </div>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
