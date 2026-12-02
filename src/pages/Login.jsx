import { useState } from 'react';
import { useNavigate } from 'react-router';

function Login() {
  const navigate = useNavigate();
  const [modoCriar, setModoCriar] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="login-page">
      <form
        className="form-card"
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/home');
        }}
      >
        <h2>OpenBoard</h2>
        <p className="login-page__subtitle">
          {modoCriar
            ? 'Crie sua conta para acessar as vagas em startups'
            : 'Entre para acessar as vagas em startups'}
        </p>

        {modoCriar && (
          <label htmlFor="nome">
            Nome
            <input
              id="nome"
              className="form__input"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              type="text"
              placeholder="Seu nome"
            />
          </label>
        )}

        <label htmlFor="email">
          Email
          <input
            id="email"
            className="form__input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="seu@email.com"
          />
        </label>

        <label htmlFor="password">
          Senha
          <input
            id="password"
            className="form__input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Sua senha"
          />
        </label>

        <button className="btn" type="submit">
          {modoCriar ? 'Criar conta' : 'Entrar'}
        </button>

        <p className="login-page__toggle">
          {modoCriar ? 'Já tem conta?' : 'Não tem conta?'}{' '}
          <button
            type="button"
            className="btn-link-inline"
            onClick={() => setModoCriar(!modoCriar)}
          >
            {modoCriar ? 'Entrar' : 'Criar conta'}
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;