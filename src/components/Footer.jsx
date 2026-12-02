import { Link } from 'react-router';

function Footer() {
  return (
    <footer>
      <p>OpenBoard 2026 todos os direitos reservados</p>

      <nav className="footer__nav">
        <Link to="/">Entrar</Link>
        <Link to="/publicar">Publicar Vaga</Link>
        <Link to="/home" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Vagas
        </Link>
      </nav>
    </footer>
  );
}

export default Footer;
