import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';

export default function TripBoard() {
    const [tripTitle, setTripTitle] = useState('Paris Adventure');
    const [tripNotes, setTripNotes] = useState('');


  useEffect(() => {
  const saved = JSON.parse(localStorage.getItem('trip-info'));

  if (saved?.title) {
    setTripTitle(saved.title);
  }

  if (saved?.notes) {
    setTripNotes(saved.notes);
  }
}, []);


  const [trip, setTrip] = useState(null);
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadTrip() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch('/trip-data.json');
        if (!res.ok) {
          throw new Error('Failed to load trip data');
        }
        const data = await res.json();
        setTrip(data.trip);
        setDays(data.days);
      } catch (err) {
        console.error(err);
        setError('Could not load itinerary.');
      } finally {
        setLoading(false);
      }
    }

    loadTrip();
  }, []);

  if (loading) {
    return (
      <main style={{ padding: '2rem', color: 'white' }}>
        <h1>{tripTitle}</h1>
        <p>Loading trip...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ padding: '2rem', color: 'white' }}>
        <h1>{tripTitle}</h1>
        <p>{error}</p>
      </main>
    );
  }

  return (
    <main style={{ padding: '2rem', color: 'white' }}>
      <h1>{tripTitle}</h1>
      {tripNotes && (<p style={{ maxWidth: '700px', marginTop: '0.5rem' }}>{tripNotes}</p>)}
      <div style={{ marginTop: '1rem' }}>
  <Button
    variant="contained"
    component={Link}
    to="/edit"
  >
    Edit Trip
  </Button>
</div>

      <p>{trip?.subtitle}</p>
      <p>
        Flight #: {trip?.flightNumber} · Arrival: {trip?.arrival} · Departure:{' '}
        {trip?.departure}
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '1.5rem',
          marginTop: '2rem',
        }}
      >
        {days.map((day) => (
          <div
            key={day.id}
            style={{
              border: '1px solid #555',
              borderRadius: '12px',
              overflow: 'hidden',
              backgroundColor: '#181818',
            }}
          >
            <img
              src={day.imageUrl}
              alt={day.location}
              style={{ width: '100%', height: '180px', objectFit: 'cover' }}
            />
            <div style={{ padding: '1rem' }}>
              <h2 style={{ margin: 0 }}>
                {day.label}: {day.location}
              </h2>
              <ul style={{ marginTop: '0.75rem', paddingLeft: '1.25rem' }}>
                {day.events.map((event, idx) => (
                  <li key={idx}>
                    <strong>{event.time}</strong> – {event.title}
                  </li>
                ))}
              </ul>
              <Link
                to={`/day/${day.id}`}
                style={{ color: '#8ab4f8', textDecoration: 'underline' }}
              >
                View details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
