import React, { useCallback } from "react";
import { useNavigate } from 'react-router-dom';

const RacunGoogle = () => {
  const navigateTo = useNavigate();

  const onLogoutSuccess = useCallback(() => {
    alert('Uspješno ste se odjavili!');
    navigateTo('/'); 
  }, [navigateTo]);

  return (
    <div className="form-container">
      <h2>Dobrodošli!</h2>
      <p>Došli ste ovdje putem Google prijave</p>
      <button className='btnLogout' onClick={onLogoutSuccess}>
          Logout
        </button>
    </div>
  );
};

export default RacunGoogle;