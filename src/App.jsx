import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CaseFile from './pages/CaseFile';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import CrimeAnalytics from './pages/CrimeAnalytics';
import CrimeMap from './pages/CrimeMap';
import AIAssistant from './pages/AIAssistant';
import Search from './pages/Search';
import NewInvestigation from './pages/NewInvestigation';
import Security from './pages/Security';
import Directives from './pages/Directives';
import LiveFeed from './pages/LiveFeed';
import SuspectQuery from './pages/SuspectQuery';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
        
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/case-files" element={<CaseFile />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/analytics" element={<CrimeAnalytics />} />
          <Route path="/heatmap" element={<CrimeMap />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/search" element={<Search />} />
          <Route path="/new-investigation" element={<NewInvestigation />} />
          <Route path="/security" element={<Security />} />
          <Route path="/directives" element={<Directives />} />
          <Route path="/live-feed" element={<LiveFeed />} />
          <Route path="/suspect-query" element={<SuspectQuery />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          {/* We will add more routes here */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
