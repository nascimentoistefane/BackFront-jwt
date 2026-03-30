import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";


const API = import.meta.env.VITE_API_URL;

export default function Home() {
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");

  const navigate = useNavigate();

  const entrar = async () => {
    try {
      const res = await axios.post(`${API}/login`, { login, senha });

      // salva token
      localStorage.setItem("token", res.data.token);

      alert("Login realizado!");

      // redireciona
      navigate("/adm");
    } catch {
      alert("Usuário ou senha inválidos");
    }
  };

  return (
    <div className="home-container">
      <div className="home-box">
        <h1>Login</h1>

        <input
          type="text"
          placeholder="Login"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button onClick={entrar}>Entrar</button>
      </div>
      
    </div>
    
  );
}