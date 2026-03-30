import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // 👈 FALTAVA ISSO
import "../styles/adm.css";

const API = import.meta.env.VITE_API_URL;

export default function Adm() {
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");

  const navigate = useNavigate(); // 👈 FALTAVA ISSO

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Acesso negado!");
      navigate("/");
    }
  }, [navigate]);

  const cadastrar = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${API}/register`,
        { login, senha },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Usuário cadastrado!");
    } catch {
      alert("Erro ao cadastrar");
    }
  };

 return (
  <div className="adm-container">
    <div className="adm-box">
      <h2>Área Administrativa</h2>

      <h3>Cadastrar Novo Usuário</h3>

      <input placeholder="Login" onChange={(e) => setLogin(e.target.value)} />

      <input
        type="password"
        placeholder="Senha"
        onChange={(e) => setSenha(e.target.value)}
      />

      <button onClick={cadastrar}>Cadastrar</button>
    </div>
  </div>
);
}