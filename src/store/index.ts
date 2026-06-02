import type { Place, Trip, Friend, User } from '../types';

export const DEMO_USER: User = {
  id: '1', name: 'David Rutz Alvarez', email: 'david@travelio.app',
  homeAddress: 'Hauptstrasse 12', homeCity: 'Herzogenbuchsee', homeCountry: 'Schweiz',
  homeLat: 47.1925, homeLng: 7.7101,
  familySituation: 'family', children: 4, language: 'de',
  biometrics: true, gpsEnabled: true, photoVisibility: 'friends',
};

export const DEMO_PLACES: Place[] = [
  { id:'p1', name:'Lissabon', country:'Portugal', countryFlag:'🇵🇹', type:'destination',
    transport:'flight', arrivalDate:'2025-06-10', departureDate:'2025-06-13', nights:3,
    lat:38.7169, lng:-9.1395, environment:['city','culture'], photos:[], tripId:'t1',
    pois:[
      {id:'poi1', name:'Tasca do Chico', category:'restaurant', rating:4, note:'Fado & Bacalhau'},
      {id:'poi2', name:'Jerónimos Kloster', category:'museum', rating:5},
      {id:'poi3', name:'Park Bar', category:'bar', rating:3},
    ]},
  { id:'p2', name:'San Sebastián', country:'Spanien', countryFlag:'🇪🇸', type:'stopover',
    transport:'car', arrivalDate:'2025-06-08', departureDate:'2025-06-09', nights:1,
    lat:43.3183, lng:-1.9812, environment:['city','beach'], photos:[], tripId:'t1', pois:[]},
  { id:'p3', name:'Mallorca', country:'Spanien', countryFlag:'🇪🇸', type:'destination',
    transport:'flight', arrivalDate:'2025-06-04', departureDate:'2025-06-07', nights:3,
    lat:39.6953, lng:3.0176, environment:['beach'], photos:[], tripId:'t1', pois:[]},
  { id:'p4', name:'Frankfurt', country:'Deutschland', countryFlag:'🇩🇪', type:'stopover',
    transport:'flight', arrivalDate:'2025-06-03', departureDate:'2025-06-03', nights:0,
    lat:50.1109, lng:8.6821, environment:['city'], photos:[], tripId:'t1', pois:[]},
  { id:'p5', name:'Schwarzwald', country:'Deutschland', countryFlag:'🇩🇪', type:'destination',
    transport:'car', arrivalDate:'2025-03-15', departureDate:'2025-03-18', nights:3,
    lat:48.0, lng:8.2, environment:['nature','mountain'], photos:[], pois:[]},
  { id:'p6', name:'Zürich', country:'Schweiz', countryFlag:'🇨🇭', type:'home',
    transport:'walk', arrivalDate:'2025-01-01', departureDate:'2025-01-01', nights:0,
    lat:47.3769, lng:8.5417, environment:['city'], photos:[], pois:[]},
];

export const DEMO_TRIPS: Trip[] = [
  { id:'t1', name:'Lissabon Sommer 2025', startDate:'2025-06-03', endDate:'2025-06-13',
    stops: DEMO_PLACES.filter(p => p.tripId === 't1'),
    party:'family', children:4, style:['beach','city'], status:'past' },
];

export const DEMO_FRIENDS: Friend[] = [];

export const COUNTRIES = [
  'Afghanistan','Ägypten','Albanien','Algerien','Andorra','Angola','Antigua und Barbuda',
  'Äquatorialguinea','Argentinien','Armenien','Aserbaidschan','Äthiopien','Australien',
  'Bahamas','Bahrain','Bangladesch','Barbados','Belarus','Belgien','Belize','Benin',
  'Bhutan','Bolivien','Bosnien und Herzegowina','Botswana','Brasilien','Brunei','Bulgarien',
  'Burkina Faso','Burundi','Cabo Verde','Chile','China','Costa Rica','Côte d\'Ivoire',
  'Dänemark','Deutschland','Djibouti','Dominica','Dominikanische Republik','Ecuador',
  'El Salvador','Eritrea','Estland','Eswatini','Fidschi','Finnland','Frankreich','Gabun',
  'Gambia','Georgien','Ghana','Grenada','Griechenland','Guatemala','Guinea','Guinea-Bissau',
  'Guyana','Haiti','Honduras','Indien','Indonesien','Irak','Iran','Irland','Island',
  'Israel','Italien','Jamaika','Japan','Jemen','Jordanien','Kambodscha','Kamerun',
  'Kanada','Kasachstan','Katar','Kenia','Kirgisistan','Kiribati','Kolumbien','Komoren',
  'Kongo','Kosovo','Kroatien','Kuba','Kuwait','Laos','Lesotho','Lettland','Libanon',
  'Liberia','Libyen','Liechtenstein','Litauen','Luxemburg','Madagaskar','Malawi',
  'Malaysia','Malediven','Mali','Malta','Marokko','Marshallinseln','Mauretanien',
  'Mauritius','Mexiko','Mikronesien','Moldau','Monaco','Mongolei','Montenegro',
  'Mosambik','Myanmar','Namibia','Nauru','Nepal','Neuseeland','Nicaragua','Niederlande',
  'Niger','Nigeria','Nordkorea','Nordmazedonien','Norwegen','Oman','Österreich',
  'Pakistan','Palau','Palästina','Panama','Papua-Neuguinea','Paraguay','Peru',
  'Philippinen','Polen','Portugal','Ruanda','Rumänien','Russland','Salomonen',
  'Sambia','Samoa','San Marino','São Tomé und Príncipe','Saudi-Arabien','Schweden',
  'Schweiz','Senegal','Serbien','Sierra Leone','Simbabwe','Singapur','Slowakei',
  'Slowenien','Somalia','Spanien','Sri Lanka','St. Kitts und Nevis','St. Lucia',
  'St. Vincent und die Grenadinen','Südafrika','Sudan','Südkorea','Südsudan',
  'Suriname','Syrien','Tadschikistan','Tansania','Thailand','Timor-Leste','Togo',
  'Tonga','Trinidad und Tobago','Tschad','Tschechien','Tunesien','Türkei',
  'Turkmenistan','Tuvalu','Uganda','Ukraine','Ungarn','Uruguay','Usbekistan',
  'Vanuatu','Vatikanstadt','Venezuela','Vereinigte Arabische Emirate',
  'Vereinigtes Königreich','Vereinigte Staaten','Vietnam','Zentralafrikanische Republik','Zypern'
];

export const LANGUAGES = [
  { code: 'de', name: 'Deutsch' }, { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' }, { code: 'it', name: 'Italiano' },
  { code: 'es', name: 'Español' }, { code: 'pt', name: 'Português' },
  { code: 'nl', name: 'Nederlands' }, { code: 'pl', name: 'Polski' },
  { code: 'ru', name: 'Русский' }, { code: 'tr', name: 'Türkçe' },
  { code: 'ar', name: 'العربية' }, { code: 'zh', name: '中文 (简体)' },
  { code: 'ja', name: '日本語' }, { code: 'ko', name: '한국어' },
  { code: 'hi', name: 'हिन्दी' }, { code: 'sv', name: 'Svenska' },
  { code: 'no', name: 'Norsk' }, { code: 'da', name: 'Dansk' },
  { code: 'fi', name: 'Suomi' }, { code: 'el', name: 'Ελληνικά' },
  { code: 'uk', name: 'Українська' }, { code: 'vi', name: 'Tiếng Việt' },
  { code: 'th', name: 'ภาษาไทย' }, { code: 'id', name: 'Bahasa Indonesia' },
];

export const GREETINGS = [
  { text: 'Bonjour', lang: 'Français' },
  { text: 'Ciao', lang: 'Italiano' },
  { text: 'Hola', lang: 'Español' },
  { text: 'Hello', lang: 'English' },
  { text: '你好', lang: '中文' },
  { text: 'こんにちは', lang: '日本語' },
  { text: 'Hallo', lang: 'Deutsch' },
  { text: 'Привет', lang: 'Русский' },
  { text: 'مرحبا', lang: 'عربي' },
  { text: 'Olá', lang: 'Português' },
  { text: 'مرحبا', lang: 'عربي' },
  { text: '안녕하세요', lang: '한국어' },
];
