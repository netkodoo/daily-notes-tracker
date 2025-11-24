import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { supabase, Note } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const markerIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export function MapView() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [center, setCenter] = useState<[number, number]>([51.505, -0.09]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchTodayNotes();
    }
  }, [user]);

  const fetchTodayNotes = async () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', user?.id)
      .gte('created_at', today.toISOString())
      .not('latitude', 'is', null)
      .not('longitude', 'is', null)
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      setNotes(data);
      setCenter([data[0].latitude!, data[0].longitude!]);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  if (notes.length === 0) {
    return (
      <div className="map-view">
        <header className="map-header">
          <button onClick={() => navigate('/')} className="btn-back">
            ← Back to Notes
          </button>
          <h1>Today's Map</h1>
        </header>
        <div className="empty-state">
          <p>No notes with location data yet. Add some notes to see them on the map!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="map-view">
      <header className="map-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Back to Notes
        </button>
        <h1>Today's Map</h1>
        <span className="note-count">{notes.length} notes</span>
      </header>

      <MapContainer
        center={center}
        zoom={13}
        style={{ height: 'calc(100vh - 80px)', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {notes.map((note) => (
          <Marker
            key={note.id}
            position={[note.latitude!, note.longitude!]}
            icon={markerIcon}
          >
            <Popup>
              <div className="map-popup">
                <strong>{formatTime(note.created_at)}</strong>
                <p>{note.content}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
