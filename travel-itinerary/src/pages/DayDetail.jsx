import { useParams } from 'react-router-dom';
import { useState } from 'react';


export default function DayDetail() {
     const { dayId } = useParams();
     const [trip, setTrip] = useState(null);
     const [day, setDay] = useState(null);
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState(null);


    return (
  <main style={{ padding: '2rem' }}>
    <h1>Day Detail Page</h1>
    <p>Day ID from URL: {dayId}</p>
    <p>Trip: {trip ? trip.title : 'none yet'}</p>
    <p>Day loaded: {day ? day.label : 'none yet'}</p>
    <p>Loading: {String(loading)}</p>
    <p>Error: {error}</p>
  </main>
);
}
