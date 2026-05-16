import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const PrijavaAuth = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  const navigateTo = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigateTo("/stranica");
    }
  }, [isAuthenticated, history]);

  return (
    <div className="form-container">
      <h2>Prijava preko Auth0</h2>
      {!isAuthenticated && (
        <button onClick={() => loginWithRedirect()}>Prijavi se (Auth0)</button>
      )}    
    </div>
  );
};

export default PrijavaAuth;

