import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PrijavaJWT = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigateTo = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/prijavajwt", {
        email,
        password,
      });
      navigateTo("/racunjwt");
    } catch (error) {
      setError("Neispravni podaci za prijavu");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleLogin}>
        <h2>Prijava JWT</h2>
        {error && <div className="error">{error}</div>}
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Lozinka:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <br />
        <button type="submit">Prijava</button>
      </form>
    </div>
  );
};

export default PrijavaJWT;