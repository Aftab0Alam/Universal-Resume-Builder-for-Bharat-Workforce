import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import CreateResume from "./pages/CreateResume";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import VersionHistory from "./pages/VersionHistory";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create" element={<CreateResume />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/versions/:resumeId" element={<VersionHistory />} />
            <Route path="*" element={<p className="page">Page not found.</p>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
