import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';
import { appenv } from './configs'
import api from './services/api';
// Fix for default marker icon
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MarkerData {
  id: number;
  name: string;
  lat: number;
  lng: number;
  description: string;
  image_url?: string;
}

interface BoundaryData {
  id: number;
  name: string;
  coordinates: [number, number][];
}

function App() {
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [boundaries, setBoundaries] = useState<BoundaryData[]>([]);
  const center: [number, number] = [-10.1640566, 123.5966468];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const markersRes = await fetch(`${appenv.BASE_URL}/api/markers`);
        const markersData = await markersRes.json();
        console.log('markersData', markersData);
        setMarkers(markersData);

        const boundariesRes = await api.get('/api/boundaries');
        const boundariesData = await boundariesRes.data;
        console.log('boundariesData', boundariesData);
        // setBoundaries(boundariesData);
        setBoundaries([
          {
            id: 1,
            name: 'Kecamatan Oebobo',
            coordinates: [
              [-10.159984, 123.612684],
              [-10.156192, 123.625694],
              [-10.156478, 123.635069],
              [-10.154761, 123.636740],
              [-10.161486, 123.643427],
              [-10.160699, 123.649096],
              [-10.163131, 123.649459],
              [-10.162487, 123.656872],
              [-10.165993, 123.656654],
              [-10.165998, 123.655533],
              [-10.166735, 123.655159],
              [-10.166504, 123.654082],
              [-10.167103, 123.653240],
              [-10.166919, 123.651836],
              [-10.168669, 123.651461],
              [-10.170512, 123.648373],
              [-10.172539, 123.648185],
              [-10.174612, 123.644909],
              [-10.174566, 123.643178],
              [-10.178112, 123.641914],
              [-10.181936, 123.622118],
              [-10.181199, 123.622118],
              [-10.181179, 123.620975],
              [-10.180579, 123.620939],
              [-10.180333, 123.619506],
              [-10.180579, 123.618144],
              [-10.180615, 123.617535],
              [-10.179380, 123.616854],
              [-10.180156, 123.615384],
              [-10.182131, 123.613592],
              [-10.181990, 123.610582],
              [-10.181602, 123.608611],
              [-10.181955, 123.608288],
              [-10.180756, 123.607822],
              [-10.178639, 123.607070],
              [-10.178534, 123.605529],
              [-10.177652, 123.604604],
              [-10.177929, 123.603859],
              [-10.177104, 123.603291],
              [-10.174825, 123.601131],
              [-10.172197, 123.599654],
              [-10.172518, 123.598830],
              [-10.171204, 123.597821],
              [-10.171008, 123.597267],
              [-10.170491, 123.596756],
              [-10.170505, 123.596287],
              [-10.170057, 123.596344],
              [-10.169769, 123.596103],
              [-10.168841, 123.595985],
              [-10.168147, 123.595904],
              [-10.167943, 123.595846],
              [-10.168000, 123.595634],
              [-10.166393, 123.594110],
              [-10.168132, 123.592074],
              [-10.167890, 123.591180],
              [-10.168374, 123.590889],
              [-10.168110, 123.590240],
              [-10.168506, 123.589905],
              [-10.168264, 123.588876],
              [-10.169409, 123.587802],
              [-10.169960, 123.586661],
              [-10.168022, 123.584357],
              [-10.167304, 123.584174],
              [-10.167101, 123.584328],
              [-10.166714, 123.584071],
              [-10.166427, 123.584602],
              [-10.165812, 123.585095],
              [-10.165466, 123.585423],
              [-10.163938, 123.584962],
              [-10.163795, 123.582403],
              [-10.163306, 123.582682],
              [-10.163270, 123.583240],
              [-10.163174, 123.583410],
              [-10.163389, 123.583604],
              [-10.162948, 123.585108],
              [-10.162828, 123.586611],
              [-10.163079, 123.587436],
              [-10.162625, 123.587618],
              [-10.162757, 123.589000],
              [-10.161933, 123.589667],
              [-10.162070, 123.591566],
              [-10.162395, 123.592199],
              [-10.162367, 123.594500],
              [-10.161534, 123.594702],
              [-10.161253, 123.596173],
              [-10.160610, 123.596438],
              [-10.160871, 123.597072],
              [-10.160042, 123.597729],
              [-10.160142, 123.597898],
              [-10.160451, 123.598129],
              [-10.160456, 123.598641],
              [-10.159835, 123.599748],
              [-10.159850, 123.599975],
              [-10.159428, 123.600714],
              [-10.159325, 123.601239],
              [-10.159319, 123.601880],
              [-10.158700, 123.601828],
              [-10.158189, 123.602932],
              [-10.157354, 123.604340],
              [-10.156887, 123.604039],
              [-10.154380, 123.610426],
              [-10.160194, 123.612751],
            ]
          }
        ]);
      } catch (error) {
        console.error('Error fetching data from backend:', error);
        // Fallback for demo if backend is not running
        // setMarkers([
        //   {
        //     id: 1,
        //     name: 'Kecamatan Oebobo',
        //     lat: -10.1640566,
        //     lng: 123.5966468,
        //     description: 'Pusat Administrasi Kecamatan',
        //     image_url: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweqq9oyC0LYQrl90Ylg6okDQYFPTjSuBHxWShkGSq2H4Cj_KuCCPDm-Da7G7UwTMcjpt7oER6eh1mLlhhTbt5is6WCu948DF3Dsu-sN-N4WmraH6frKG0xpI5T9QQo4R6h-8z_gy=w408-h725-k-no'
        //   },
        //   {
        //     id: 2,
        //     name: 'Kelurahan Oebufu',
        //     lat: -10.1749338,
        //     lng: 123.6093277,
        //     description: 'Salah satu kelurahan di Oebobo'
        //   }
        // ]);
        // setBoundaries([
        //   {
        //     id: 1,
        //     name: 'Kecamatan Oebobo',
        //     coordinates: [
        //       [-10.1509, 123.5868],
        //       [-10.1512, 123.5960],
        //       [-10.1520, 123.6035],
        //       [-10.1545, 123.6128],
        //       [-10.1580, 123.6210],
        //       [-10.1640, 123.6280],
        //       [-10.1700, 123.6295],
        //       [-10.1760, 123.6260],
        //       [-10.1815, 123.6200],
        //       [-10.1840, 123.6120],
        //       [-10.1820, 123.6035],
        //       [-10.1780, 123.5960],
        //       [-10.1720, 123.5905],
        //       [-10.1645, 123.5875],
        //       [-10.1565, 123.5865],
        //       [-10.1509, 123.5868]
        //     ]
        //   }
        // ]);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>WebGIS with Leaflet</h1>
      </header>
      <main className="map-container">
        <MapContainer 
          center={center} 
          zoom={14} 
          scrollWheelZoom={true} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {markers && markers.map(marker => (
            <Marker key={marker.id} position={[marker.lat, marker.lng]}>
              <Popup>
                <div style={{ textAlign: 'center' }}>
                  <h3 style={{ margin: '0 0 10px 0' }}>{marker.name}</h3>
                  {marker.image_url && (
                    <img 
                      src={marker.image_url} 
                      alt={marker.name} 
                      style={{ width: '100%', borderRadius: '4px' }} 
                    />
                  )}
                  <p style={{ marginTop: '10px' }}>{marker.description}</p>
                </div>
              </Popup>
            </Marker>
          ))}

          {boundaries && boundaries.map(boundary => (
            <Polygon 
              key={boundary.id}
              positions={boundary.coordinates}
              pathOptions={{ 
                color: 'blue', 
                fillColor: 'blue', 
                fillOpacity: 0.1,
                weight: 2,
                stroke: true
              }}
            >
              <Popup>{boundary.name}</Popup>
            </Polygon>
          ))}
        </MapContainer>
      </main>
    </div>
  )
}

export default App
