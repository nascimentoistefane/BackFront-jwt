import { useState } from "react";
import "../styles/contatos.css"


export default function Contatos() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [assunto, setAssunto] = useState("");

  const enviar = () => {
    alert("Mensagem enviada com sucesso!");
  };
  
  return (
    <div className="contato-container">
      <div className="contato-box">
        <h2>Contato</h2>
  
        <div className="form-box">
          <input
            placeholder="Nome"
            onChange={(e) => setNome(e.target.value)}
          />
  
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
  
          <input
            type="text"
            placeholder="Assunto"
            onChange={(e) => setAssunto(e.target.value)}
          />
  
          <button onClick={enviar}>Enviar</button>
        </div>
      </div>
    </div>
  );
}