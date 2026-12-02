import { Link } from 'react-router';

function Page404() {
  return (
    <div className="login-page">
      <div className="form-card" style={{ textAlign: 'center', alignItems: 'center' }}>
        <h1>404</h1>
        <p className="login-page__subtitle">Página não encontrada</p>
        <Link className="btn" to="/">
          Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
}

export default Page404;
