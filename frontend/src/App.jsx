import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import IncidentList from './pages/IncidentList';
import IncidentDetail from './pages/IncidentDetail';
import CreateIncident from './pages/CreateIncident';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>Incident Tracker</h1>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<IncidentList />} />
            <Route path="/incident/new" element={<CreateIncident />} />
            <Route path="/incident/:id" element={<IncidentDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

