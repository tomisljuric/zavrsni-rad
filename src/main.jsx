import React from 'react'
import { createRoot } from 'react-dom/client';
import { Auth0Provider } from "@auth0/auth0-react";
import App from './App.jsx'
import './index.css'


const root = createRoot(document.getElementById('root'));

root.render(
<Auth0Provider
    domain="dev-8lmk4u6v26bx1vkh.eu.auth0.com"
    clientId="Nz2r5NUdlvzeh3E0j1akjp2NRr8mtVZP"
    authorizationParams={{
      redirect_uri: window.location.origin
    }}
  >
      <App />
  </Auth0Provider>,
);
