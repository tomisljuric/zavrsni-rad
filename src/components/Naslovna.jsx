import React from "react";
import { Link } from "react-router-dom";
import "./Naslovna.css";

const Naslovna = () => {
    return (
      <div className="naslov">
        <h1>Dobrodošli na početnu stranicu</h1>
        <div className="button-container">
          <Link to="/registracija">
            <button>Registracija</button>
          </Link>
          <Link to="/prijava">
            <button>Prijava session</button>
          </Link>
          <Link to="/prijavajwt">
          <button>Prijava JWT</button>
          </Link>
          <Link to="/prijava-auth">
            <button>Prijava sa Auth0</button>
          </Link>
          <Link to="/prijavagoogle">
          <button>Prijava preko socijalne mreže (Google)</button>
          </Link>
        </div>
      </div>
    );
  };
  
  export default Naslovna;