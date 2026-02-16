// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/' || location.pathname === '/login';

  return (
    <>
      {!isLoginPage && <Navbar />}

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/chat/*" element={<RemoteRedirect />} />
        <Route path="/insurance/*" element={<RemoteRedirect />} />
      </Routes>
    </>
  );
}

function RemoteRedirect() {
  // App shell only controls layout
  return <div id="remote-root"></div>;
}

function Navbar() {
  return (
    <nav>
      <a href="/home">Home</a> | <a href="http://localhost:3001">Chat</a> | <a href="http://localhost:3002">Insurance</a>
    </nav>
  );
}

function Home() {
  return <h1>App Shell Home</h1>;
}
