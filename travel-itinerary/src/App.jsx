import { Routes, Route } from 'react-router-dom';
import TripBoard from './pages/TripBoard';
import DayDetail from './pages/DayDetail';
import EditTrip from './pages/EditTrip';

function App() {
  return (
    <Routes>
      <Route path="/" element={<TripBoard />} />
      <Route path="/day/:dayId" element={<DayDetail />} />
      <Route path="/edit" element={<EditTrip />} />
    </Routes>
  );
}

export default App;
