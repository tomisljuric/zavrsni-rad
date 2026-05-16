import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

const Stranica = () => {
  const { logout } = useAuth0();

  return (
    <div className="naslov">
      <h2>Dobrodošli!</h2>
      Došli ste ovdje putem prijave preko Auth0 
      <div className="form-container">
        <button onClick={() => logout({ returnTo: window.location.origin })}>
          Odjava
        </button>
      </div>
    </div>
  );
};

export default Stranica;