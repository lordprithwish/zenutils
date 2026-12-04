import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router';
import Home from './pages/Home';
import Welcome from './pages/Welcome';
import Calculator from './components/calculator';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/calculator" element={<Calculator />} />
      </Routes>
    </HashRouter>
  </StrictMode>,
);
