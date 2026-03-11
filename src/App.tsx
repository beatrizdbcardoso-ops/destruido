import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import CryptoDashboard from './pages/CryptoDashboard';
import CryptoPortfolio from './pages/CryptoPortfolio';
import CryptoAssetDetail from './pages/CryptoAssetDetail';
import NitroHome from './pages/NitroHome';
import NitroCarDetail from './pages/NitroCarDetail';
import NitroComp from './pages/NitroComp';
import NitroBooking from './pages/NitroBooking';
import { CryptoNavbar, NitroNavbar } from './components/Navbars';

const AppContent = () => {
  const location = useLocation();
  const isCrypto = location.pathname.startsWith('/crypto');
  const isNitro = location.pathname.startsWith('/nitro');

  return (
    <>
      <AnimatePresence mode="wait">
        <div key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            
            {/* Crypto App */}
            <Route path="/crypto" element={<CryptoDashboard />} />
            <Route path="/crypto/portfolio" element={<CryptoPortfolio />} />
            <Route path="/crypto/asset/:symbol" element={<CryptoAssetDetail />} />
            <Route path="/crypto/markets" element={<CryptoDashboard />} />
            <Route path="/crypto/news" element={<CryptoDashboard />} />
            <Route path="/crypto/settings" element={<CryptoDashboard />} />

            {/* Nitro App */}
            <Route path="/nitro" element={<NitroHome />} />
            <Route path="/nitro/garage" element={<NitroCarDetail />} />
            <Route path="/nitro/battle" element={<NitroComp />} />
            <Route path="/nitro/stats" element={<NitroBooking />} />
            <Route path="/nitro/profile" element={<NitroHome />} />
          </Routes>
        </div>
      </AnimatePresence>

      {isCrypto && <CryptoNavbar />}
      {isNitro && <NitroNavbar />}
    </>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
