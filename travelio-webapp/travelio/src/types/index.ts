export type Screen = 'splash' | 'login' | 'register' | 'stats' | 'dna' | 'map' | 'add-place' | 'route' | 'trip-planner' | 'trips' | 'ai-chat' | 'travelitos' | 'privacy' | 'profile';

export type FamilySituation = 'alone' | 'couple' | 'family' | 'group';
export type TransportType = 'flight' | 'train' | 'car' | 'bus' | 'bike' | 'ship' | 'walk' | 'moto';
export type PlaceType = 'destination' | 'stopover' | 'home';
export type EnvType = 'mountain' | 'beach' | 'city' | 'nature' | 'culture';

export interface User {
  id: string;
  name: string;
  email: string;
  homeAddress: string;
  homeCity: string;
  homeCountry: string;
  homeLat: number;
  homeLng: number;
  familySituation: FamilySituation;
  children: number;
  language: string;
  biometrics: boolean;
  gpsEnabled: boolean;
  photoVisibility: 'all' | 'friends' | 'none';
}

export interface Place {
  id: string;
  name: string;
  country: string;
  countryFlag: string;
  type: PlaceType;
  transport: TransportType;
  arrivalDate: string;
  departureDate: string;
  nights: number;
  lat: number;
  lng: number;
  environment: EnvType[];
  photos: string[];
  pois: POI[];
  tripId?: string;
  notes?: string;
}

export interface POI {
  id: string;
  name: string;
  category: 'restaurant' | 'bar' | 'museum' | 'park' | 'hotel' | 'beach' | 'viewpoint' | 'shop' | 'nightlife' | 'sport';
  rating: number;
  note?: string;
}

export interface Trip {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  stops: Place[];
  party: FamilySituation;
  children: number;
  style: EnvType[];
  status: 'planned' | 'active' | 'past';
}

export interface Friend {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  relationship: 'friend' | 'acquaintance';
  lastLocation?: string;
  isLive: boolean;
  privacy: {
    canSeeLive: boolean;
    canSeeRoutes: boolean;
    canSeePOIs: boolean;
    canSeePhoto: boolean;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface AppState {
  screen: Screen;
  user: User | null;
  isDemo: boolean;
  places: Place[];
  trips: Trip[];
  friends: Friend[];
  chatMessages: ChatMessage[];
  activeTrip: Trip | null;
}
