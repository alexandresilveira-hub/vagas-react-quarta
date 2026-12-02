import { Link } from 'react-router'

function Header() {
  return (
    <header>
      <Link to="/home" className="header__logo">
        <h1>OpenBoard</h1>
      </Link>
      <div className="header__actions">
        <Link id="testelink" to="/">Entrar</Link>
        <Link className="btn" to="/publicar">Publicar Vaga</Link>
      </div>
    </header>
  )
}

export default Header;