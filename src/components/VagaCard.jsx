import { Link } from 'react-router';

function VagaCard({ id, empresa, cargo, salario, modelo, area, localizacao, publicada }) {
  return (
    <div className="card">
      <div className="card__avatar">{empresa[0]}</div>
      <div className="card__text">
        <p>{empresa}</p>
        <h3 className="card__title">{cargo}</h3>
        <span className="card__badge">{salario}</span>{' '}
        <span className="card__badge">{modelo}</span>{' '}
        {area && <span className="card__badge">{area}</span>}{' '}
        {localizacao && <span className="card__badge">{localizacao}</span>}
      </div>
      <div className="card__actions">
        <span>{publicada}</span>
        <Link to={`/vaga/${id}`}>candidatar-se</Link>
      </div>
    </div>
  );
}

export default VagaCard;
