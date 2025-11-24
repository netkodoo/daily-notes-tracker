import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, Note } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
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
      .order('created_at', { ascending: false });

    if (!error && data) {
      setNotes(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { error } = await supabase.from('notes').insert({
          user_id: user?.id,
          content: content.trim(),
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        if (!error) {
          setContent('');
          fetchTodayNotes();
        }
        setLoading(false);
      },
      async () => {
        setLocationError('Location access denied. Saving without location.');

        const { error: dbError } = await supabase.from('notes').insert({
          user_id: user?.id,
          content: content.trim(),
          latitude: null,
          longitude: null,
        });

        if (!dbError) {
          setContent('');
          fetchTodayNotes();
        }
        setLoading(false);
      }
    );
  };

  const handleDelete = async (id: string) => {
    await supabase.from('notes').delete().eq('id', id);
    fetchTodayNotes();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const notesWithLocation = notes.filter(note => note.latitude && note.longitude);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Daily Notes</h1>
          <p className="date">{new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</p>
        </div>
        <div className="header-actions">
          {notesWithLocation.length > 0 && (
            <button onClick={() => navigate('/map')} className="btn-secondary">
              View Map ({notesWithLocation.length})
            </button>
          )}
          <button onClick={handleLogout} className="btn-secondary">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <form onSubmit={handleSubmit} className="note-form">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows={4}
            disabled={loading}
          />
          {locationError && <p className="location-warning">{locationError}</p>}
          <button type="submit" className="btn-primary" disabled={loading || !content.trim()}>
            {loading ? 'Saving...' : 'Add Note'}
          </button>
        </form>

        <div className="notes-list">
          {notes.length === 0 ? (
            <div className="empty-state">
              <p>No notes yet today. Start by adding your first note above!</p>
            </div>
          ) : (
            notes.map((note) => (
              <div key={note.id} className="note-card">
                <div className="note-header">
                  <span className="note-time">{formatTime(note.created_at)}</span>
                  {note.latitude && note.longitude && (
                    <span className="location-badge">📍</span>
                  )}
                </div>
                <p className="note-content">{note.content}</p>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
