import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import CropInfo from './pages/CropInfo';
import FertilizerRecommendation from './pages/FertilizerRecommendation';
import DiseaseDetection from './pages/DiseaseDetection';
import Marketplace from './pages/Marketplace';
import ToolsEquipment from './pages/ToolsEquipment';
import Dealerships from './pages/Dealerships';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Check both context user AND localStorage for signup redirect fix
  const hasUser = user || localStorage.getItem('farmtech_user');

  // Show login/signup without navbar for unauthenticated users
  if (!hasUser) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  // Show dashboard and other pages with navbar for authenticated users
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/crops" element={<CropInfo />} />
          <Route path="/fertilizers" element={<FertilizerRecommendation />} />
          <Route path="/disease" element={<DiseaseDetection />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/tools" element={<ToolsEquipment />} />
          <Route path="/dealerships" element={<Dealerships />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/login" element={<Navigate to="/dashboard" />} />
          <Route path="/signup" element={<Navigate to="/dashboard" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
