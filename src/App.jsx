import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Registracija from "./components/Registracija";
import Naslovna from "./components/Naslovna";
import PrijavaAuth from "./components/PrijavaAuth0";
import './App.css'
import Stranica from "./components/Stranica";
import Prijava from "./components/Prijava";
import Racun from "./components/Racun";
import RacunJWT from "./components/RacunJWT";
import PrijavaJWT from "./components/PrijavaJWT";
import RacunGoogle from "./components/RacunGoogle";
import PrijavaGoogle from "./components/PrijavaGoogle";

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route
            path="/registracija"
            element={<Registracija />}
          />
          <Route path="/prijava-auth" element={<PrijavaAuth />} />
          <Route path="/stranica" element={<Stranica />} />
          <Route path="/prijava" element={<Prijava />} />
          <Route path="/prijavajwt" element={<PrijavaJWT />} />
          <Route path="/racun" element={<Racun />} />
          <Route path="/racunjwt" element={<RacunJWT />} />
          <Route path="/prijavagoogle" element={<PrijavaGoogle />} />
          <Route path="/racungoogle" element={<RacunGoogle />} />
          <Route path="/" element={<Naslovna />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
