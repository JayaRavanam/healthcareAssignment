import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DoctorsProvider } from "./context/DoctorsContext";
import LandingPage from "./pages/LandingPage";
import DoctorProfile from "./pages/DoctorProfile";

const App: React.FC = () => {
  return (
    <DoctorsProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <header className="bg-blue-600 text-white p-4 text-center text-2xl font-semibold">
            Healthcare Appointment Booking
          </header>
          <main className="p-4 max-w-4xl mx-auto">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/doctor/:id" element={<DoctorProfile />} />
            </Routes>
          </main> 
        </div>
      </Router>
    </DoctorsProvider>
  );
};

export default App;
