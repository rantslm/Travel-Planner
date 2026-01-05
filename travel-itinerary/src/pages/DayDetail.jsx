import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function DayDetail() {
  const { dayId } = useParams();

  const [trip, setTrip] = useState(null);
  const [day, setDay] = useState(null);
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
        // we will use setTrip & setDay in the next step
      } catch (err) {
        console.error(err);
        setError('Could not load itinerary.');
      } finally {
        setLoading(false);
      }
    }

    loadTrip();
  }, []);
}