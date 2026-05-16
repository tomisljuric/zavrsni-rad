import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Registracija = () => {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    const navigateTo = useNavigate();
  
    const handleRegister = async (e) => {
      e.preventDefault();
  
      try {
        const response = await axios.post("http://localhost:3000/registracija", {
          name,
          surname,
          email,
          password
        });
        navigateTo("/");
      } catch (error) {
        console.error(error.message);
      }
    };
  
    return (
      <div className="form-container">
        <form onSubmit={handleRegister}>
          <h2>Registracija</h2>
          <label>
            Ime:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <br />
          <label>
            Prezime:
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              required
            />
          </label>
          <br />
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
          <button type="submit">Registriraj se</button>
        </form>
      </div>
    );
  };
  
export default Registracija;