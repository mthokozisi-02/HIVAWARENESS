import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import InformationPage from './pages/InformationPage';
import AutomationPage from './pages/AutomationPage';
import DistributionPage from './pages/DistributionPage';
import './styles/index.css';
import './styles/animations.css';

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"             element={<LandingPage />} />
        <Route path="/information"  element={<InformationPage />} />
        <Route path="/automation"   element={<AutomationPage />} />
        <Route path="/distribution" element={<DistributionPage />} />
        <Route path="*"             element={<LandingPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AppRoutes />
      <Footer />
    </BrowserRouter>
  );
}
