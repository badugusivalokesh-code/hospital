/**
 * App.js — Root component with React Router DOM setup
 * Demonstrates: BrowserRouter, Routes, Route, nested routing, Outlet
 */
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

/* Layout components */
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import Toast   from './components/Toast';

/* Context provider */
import { AppProvider } from './context/AppContext';

/* Pages */
import Home          from './pages/Home';
import Doctors       from './pages/Doctors';
import DoctorDetail  from './pages/DoctorDetail';
import Appointments  from './pages/Appointments';
import About         from './pages/About';
import Contact       from './pages/Contact';

/* Services — nested routing */
import ServicesList  from './pages/services/ServicesList';
import ServiceDetail from './pages/services/ServiceDetail';

/* 404 */
import NotFound      from './pages/NotFound';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        {/* Sticky top navbar */}
        <Navbar />

        <main>
          <Routes>
            {/* Home */}
            <Route path="/"              element={<Home />} />

            {/* Services — nested routes */}
            <Route path="/services"      element={<ServicesList />}>
              <Route path=":slug"        element={<ServiceDetail />} />
            </Route>

            {/* Doctors */}
            <Route path="/doctors"       element={<Doctors />} />
            <Route path="/doctors/:id"   element={<DoctorDetail />} />

            {/* Appointments */}
            <Route path="/appointments"  element={<Appointments />} />

            {/* About */}
            <Route path="/about"         element={<About />} />

            {/* Contact */}
            <Route path="/contact"       element={<Contact />} />

            {/* Catch-all 404 */}
            <Route path="*"              element={<NotFound />} />
          </Routes>
        </main>

        {/* Site footer */}
        <Footer />

        {/* Global toast notifications (rendered via context) */}
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}
