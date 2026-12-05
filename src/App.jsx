// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import './styles/App.css';
import LoaderOverlay from './components/loaders/LoaderOverlay';
import LandingPage from './components/LandingPage';
import Home from './components/Home';
import Favorites from "./components/Favorites";
import "../src/styles/Variables.css";

import { Routes, Route, useLocation, Link, Navigate, useNavigate } from 'react-router-dom';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(() => navigator.onLine);
  const [pendingUpdate, setPendingUpdate] = useState(null);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [welcomeSeen, setWelcomeSeen] = useState(() => {
    try { return window.localStorage.getItem('domchoose:welcome-seen:v1') === 'true'; }
    catch { return false; }
  });
  const shouldReloadRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateOnlineState = () => setIsOnline(navigator.onLine);
    const captureUpdate = (event) => setPendingUpdate(event.detail);
    const captureInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const reloadAfterUpdate = () => {
      if (shouldReloadRef.current) window.location.reload();
    };

    window.addEventListener('online', updateOnlineState);
    window.addEventListener('offline', updateOnlineState);
    window.addEventListener('domchoose:sw-update', captureUpdate);
    window.addEventListener('beforeinstallprompt', captureInstallPrompt);
    navigator.serviceWorker?.addEventListener('controllerchange', reloadAfterUpdate);
    return () => {
      window.removeEventListener('online', updateOnlineState);
      window.removeEventListener('offline', updateOnlineState);
      window.removeEventListener('domchoose:sw-update', captureUpdate);
      window.removeEventListener('beforeinstallprompt', captureInstallPrompt);
      navigator.serviceWorker?.removeEventListener('controllerchange', reloadAfterUpdate);
    };
  }, []);

  const installApp = async () => {
    if (!installPrompt) return;
    try {
      await installPrompt.prompt();
      await installPrompt.userChoice;
    } finally {
      setInstallPrompt(null);
    }
  };

  const applyUpdate = () => {
    const waitingWorker = pendingUpdate?.waiting;
    if (!waitingWorker) return;
    shouldReloadRef.current = true;
    waitingWorker.postMessage({ type: 'SKIP_WAITING' });
  };

  const finishWelcome = () => {
    try { window.localStorage.setItem('domchoose:welcome-seen:v1', 'true'); } catch { /* storage may be disabled */ }
    setWelcomeSeen(true);
    navigate('/home', { replace: true });
  };

  if (loading && location.pathname === '/') {
    return <LoaderOverlay />;
  }

  return (
    <>
      <Routes>
        <Route path="/" element={welcomeSeen ? <Navigate to="/home" replace /> : <LandingPage onContinue={finishWelcome} installAvailable={Boolean(installPrompt)} onInstall={installApp} />} />
        <Route path="/home" element={<Home installAvailable={Boolean(installPrompt)} onInstall={installApp} />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="*" element={<main className="not-found"><h1>No encontramos esa página</h1><p>La dirección puede haber cambiado.</p><Link to="/">Volver al inicio</Link></main>} />
      </Routes>
      <div className="app-status-stack" aria-live="polite">
        {!isOnline && <p className="app-status-message" role="status">Sin conexión. La app está disponible; los cambios pueden tardar en sincronizarse.</p>}
        {pendingUpdate && <button className="app-status-message app-status-action" type="button" onClick={applyUpdate}>Hay una actualización lista. Toca para recargar.</button>}
      </div>
    </>
  );
}

export default App;
