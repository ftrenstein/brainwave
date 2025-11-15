import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SyllabusPage from './pages/SyllabusPage';
import DashboardPage from './pages/DashboardPage';
import FlashcardsPage from './pages/FlashcardsPage';
import Sidebar from './components/Sidebar';

function AppContent() {
  const location = useLocation();
  const showSidebar = location.pathname !== '/';

  return (
    <>
      {showSidebar && <Sidebar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/syllabus" element={<SyllabusPage />} />
        <Route path="/dashboard/:syllabusId" element={<DashboardPage />} />
        <Route path="/flashcards/:syllabusId" element={<FlashcardsPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
