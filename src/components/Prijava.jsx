import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Prijava.css";

const Prijava = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigateTo = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/prijavasession", {
        email,
        password,
      });
      navigateTo("/racun");
    } catch (error) {
      setError("Neispravni podaci za prijavu");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleLogin}>
        <h2>Prijava session</h2>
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

export default Prijava;