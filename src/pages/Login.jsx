import React, { useState, useEffect } from "react";
import "./Login.css";
import { initInteractions } from "../utils/interactive";
import { useNavigate } from "react-router-dom"; // 👈 mejor que window.location.href

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Inicializar los cursores y efectos
    initInteractions();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 👇 simulación de login (sin backend)
    if (email && password) {
      alert("Login exitoso (simulado)");
      navigate("/dashboard"); // 👈 va al dashboard sin recargar
    } else {
      alert("Credenciales incorrectas (simulado)");
    }
  };

  return (
    <div className="login-page">
      {/* Polaroids de fondo */}
      <div className="polaroid polaroid1">
        <img src="/img/cosecha.jpg" alt="obra 1" />
      </div>
      <div className="polaroid polaroid2">
        <img src="/img/despertar.jpg" alt="obra 2" />
      </div>
      <div className="polaroid polaroid3">
        <img src="/img/memoria.jpg" alt="obra 3" />
      </div>
      <div className="polaroid polaroid4">
        <img src="/img/ancestral.jpg" alt="obra 4" />
      </div>

      <div className="login-container">
        <form onSubmit={handleSubmit}>
          <h2 className="login-title">
            <div className="login-text">
              <span className="line1">CAFÉ</span>
              <span className="line2">ARTE</span>
            </div>
            <img
              src="/img/LogosoloW.png"
              alt="Logo Café Arte"
              className="login-logo"
            />
          </h2>

          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Entrar</button>
        </form>
      </div>

      {/* 👇 Cursores personalizados */}
      <div id="cursorOuter" className="cursor-outer"></div>
      <div id="cursorInner" className="cursor-inner"></div>
    </div>
  );
}

export default Login;
