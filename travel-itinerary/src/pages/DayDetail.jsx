import { useParams } from 'react-router-dom';


export default function DayDetail() {
     const { dayId } = useParams();

    return (
    <main style={{ padding: '2rem' }}>
      <h1>Day Detail Page</h1>
      <p>Day ID from URL: {dayId}</p>
    </main>
  );
}
