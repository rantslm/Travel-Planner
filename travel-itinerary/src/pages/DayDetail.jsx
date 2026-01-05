import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function DayDetail() { // get the dayId from the URL
  const { dayId } = useParams();

  // STATE VALUES
  const [trip, setTrip] = useState(null); // trip info
  const [day, setDay] = useState(null); // stores specific day object
  const [events, setEvents] = useState([]); //stores events for the day --can modify later
  const [loading, setLoading] = useState(false); //controls loading state while fetching data
  const [error, setError] = useState(null); //holds error messages

  /** DATA FETCH EFFECT
   * runs whenever dayId changes*/ 

  useEffect(() => {
    async function loadTrip() {
      try {
        setLoading(true);  // start loading
        setError(null); // clear previous errors

        const res = await fetch('/trip-data.json');
        if (!res.ok) {
          throw new Error('Failed to load trip data');
        }

        const data = await res.json();
        console.log('Trip data in DayDetail:', data);

        //save trip metadata to state
        setTrip(data.trip); 
        // find the specific day based on dayId from URL
        const foundDay = data.days.find(d => String(d.id) === String(dayId));
        // save the selected day to state
        setDay(foundDay || null);
        // copy events to local state so UI changes wont affect original data
        setEvents(
            (foundDay?.events || []).map(ev => ({
                ...ev,
                done: false, // add a checkbox flag
            }))
        );

      } catch (err) {
        console.error(err);
        setError('Could not load itinerary.');
      } finally {
        setLoading(false); // end loading
      }
    }
    
    loadTrip();
  }, [dayId]); // rerun effect with URL dayId changes


  // conditional rendering 
  if (loading) {
    return <main style={{ padding: '2rem', color: 'white' }}>Loading…</main>;
  }

  if (error) {
    return <main style={{ padding: '2rem', color: 'white' }}>{error}</main>;
  }

  // Toggle the done flag for a single event (by index)
  function toggleEventDone(index) {
    setEvents(prev =>
      prev.map((ev, i) =>
        i === index ? { ...ev, done: !ev.done } : ev
      )
    );
  }

  // MAIN CONTENT RENDERING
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
          {events.map((ev, index) => (
            <li
            key={index}
            style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 0',
            color: ev.done ? '#aaa' : 'white', // gray out if done
            textDecoration: ev.done ? 'line-through' : 'none', // strike through if done
      }}
    >
        {/* Checkbox reflects done state */}
        <input
        type="checkbox"
        checked={ev.done}
        onChange={() => toggleEventDone(index)}
        />
        <span>
            <strong style={{ marginRight: '0.5rem' }}>{ev.time}</strong>
            {ev.title}
            </span>
            </li>
          ))}
        </ul>
      </div>
    )}
    </main>
  );
}