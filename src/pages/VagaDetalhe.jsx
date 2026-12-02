import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import vagaList from '../data/vagas.js';

function VagaDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidatado, setCandidatado] = useState(false);

  const indiceAtual = vagaList.findIndex((item) => item.id === Number(id));
  const vagaSelecionada = vagaList[indiceAtual];

  function irParaProxima() {
    const proximoIndice = (indiceAtual + 1) % vagaList.length;
    setCandidatado(false);
    navigate(`/vaga/${vagaList[proximoIndice].id}`);
  }

  return (
    <div className="page-wrapper">
      <Header />

      <main className="page-container">
        {!vagaSelecionada ? (
          <div className="detalhe-card">
            <h2>Vaga com o ID {id} não encontrada</h2>
            <Link className="btn-link" to="/home">
              Voltar para as vagas
            </Link>
          </div>
        ) : (
          <div className="detalhe-card">
            <div className="detalhe-card__header">
              <div className="detalhe-card__top">
                <div className="card__avatar">{vagaSelecionada.empresa[0]}</div>
                <div>
                  <p className="detalhe-card__empresa">{vagaSelecionada.empresa}</p>
                  <h2>{vagaSelecionada.cargo}</h2>
                </div>
              </div>

              <Link className="btn-link" to="/home">
                Voltar para vagas
              </Link>
            </div>

            <div className="detalhe-card__badges">
              <span className="card__badge">{vagaSelecionada.salario}</span>
              <span className="card__badge">{vagaSelecionada.modelo}</span>
              <span className="card__badge">{vagaSelecionada.area}</span>
              <span className="card__badge">{vagaSelecionada.localizacao}</span>
              <span className="card__badge">Publicada há {vagaSelecionada.publicada}</span>
            </div>

            <div className="detalhe-card__actions">
              <button
                className="btn"
                type="button"
                onClick={() => setCandidatado(true)}
                disabled={candidatado}
              >
                {candidatado ? 'Candidatura enviada' : 'Candidatar-se'}
              </button>

              <button className="btn btn--outline" type="button" onClick={irParaProxima}>
                Próxima vaga
              </button>
            </div>

            {candidatado && (
              <p className="msg-sucesso">
                Candidatura para {vagaSelecionada.cargo} enviada com sucesso!
              </p>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default VagaDetalhe;
