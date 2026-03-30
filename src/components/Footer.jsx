import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Meu Projeto - Todos os direitos reservados</p>

      <div className="socials">
        <a href="#">
          <FaFacebook />
        </a>

        <a href="#">
          <FaInstagram />
        </a>

        <a href="#">
          <FaGithub />
        </a>
      </div>
    </footer>
  );
}