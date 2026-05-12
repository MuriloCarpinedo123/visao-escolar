import React, { useState } from "react";
import "./Login.css";
import logo from "./logo.png";

function App() {

  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <div className="container">

      <div className="card">

        {/* LADO ESQUERDO */}
        <div className="lado-esquerdo">

          <img
              src={logo}
              alt="logo"
              className="logo"
          />

        </div>

        {/* LINHA */}
        <div className="linha"></div>

        {/* LADO DIREITO */}
        <div className="lado-direito">


          <input
            type="text"
            placeholder="Digite seu RM"
          />


          <div className="input-senha">

            <input
              type={mostrarSenha ? "text" : "password"}
              placeholder="Digite sua senha"
            />

            <button
              onClick={() => setMostrarSenha(!mostrarSenha)}
            >
              👁
            </button>

          </div>

          <button className="btn-entrar">
            ENTRAR
          </button>

        </div>

        {/* BARRA AZUL */}
        <div className="barra"></div>

      </div>

    </div>
  );
}

export default App;