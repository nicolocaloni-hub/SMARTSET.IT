/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AppDetail from './pages/AppDetail';
import Documents from './pages/Documents';
import AboutUs from './pages/AboutUs';

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Vai al contenuto
        </a>
        <Navbar />
        <main id="contenuto" className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/app/:appId" element={<AppDetail />} />
            <Route path="/documenti" element={<Documents />} />
            <Route path="/chi-siamo" element={<AboutUs />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
