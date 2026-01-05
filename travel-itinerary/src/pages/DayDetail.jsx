import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function DayDetail() {
  const { dayId } = useParams();

  const [trip, setTrip] = useState(null);
  const [day, setDay] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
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
        console.log('Trip data in DayDetail:', data);

        setTrip(data.trip);
        const foundDay = data.days.find(d => String(d.id) === String(dayId));
        setDay(foundDay || null);
        setEvents(foundDay?.events || []);
console.log('Events state:', foundDay?.events);


      } catch (err) {
        console.error(err);
        setError('Could not load itinerary.');
      } finally {
        setLoading(false);
      }
    }
    
    loadTrip();
  }, [dayId]);

  if (loading) {
    return <main style={{ padding: '2rem', color: 'white' }}>Loading…</main>;
  }

  if (error) {
    return <main style={{ padding: '2rem', color: 'white' }}>{error}</main>;
  }

  return (
    <main style={{ padding: '2rem', color: 'white' }}>
      <h1>Day Detail Page</h1>

      <p>Day ID from URL: {dayId}</p>

      <p>Trip title: {trip ? trip.title : 'no trip yet'}</p>

      <p>Day: {day ? `${day.label} — ${day.location}` : 'no day yet'}</p>

      {day && (
  <img
    src={day.imageUrl}
    alt={day.location}
    style={{
      width: '100%',
      maxWidth: '700px',
      borderRadius: '16px',
      marginTop: '1rem',
      maxHeight: '350px',
      objectFit: 'cover',
    }}
  />
)}
    {day && (
      <div style={{ marginTop: '1.5rem' }}>
        <h3>Plan for this day</h3>
        <ul style={{ marginTop: '0.75rem', paddingLeft: '1.25rem' }}>
          {day.events.map((ev, index) => (
            <li key={index}>
              <strong>{ev.time}</strong> — {ev.title}
            </li>
          ))}
        </ul>
      </div>
    )}


    </main>
  );
}