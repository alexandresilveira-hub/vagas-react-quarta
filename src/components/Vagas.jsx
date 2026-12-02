import { useState } from 'react';
import vagaList from '../data/vagas.js';
import VagaCard from './VagaCard.jsx';

const opcoesModelo = ['Efetivo', 'Estágio', 'Meio período'];
const opcoesArea = ['Engenharia', 'Design', 'Gestão'];
const opcoesLocal = ['São Paulo', 'Santa Catarina', 'Rio de Janeiro'];

function Vagas() {
  const [modelos, setModelos] = useState([]);
  const [areas, setAreas] = useState([]);
  const [localizacoes, setLocalizacoes] = useState([]);
  const [atualizadoEm, setAtualizadoEm] = useState('agora');

  function atualizarLista() {
    const hora = new Date().toLocaleTimeString('pt-BR');
    setAtualizadoEm(`às ${hora}`);
  }

  function toggleFiltro(lista, setLista, valor) {
    if (lista.includes(valor)) {
      setLista(lista.filter((item) => item !== valor));
    } else {
      setLista([...lista, valor]);
    }
  }

  function limparFiltros(e) {
    e.preventDefault();
    setModelos([]);
    setAreas([]);
    setLocalizacoes([]);
  }

  const vagasFiltradas = vagaList.filter((vaga) => {
    const bateModelo = modelos.length === 0 || modelos.includes(vaga.modelo);
    const bateArea = areas.length === 0 || areas.includes(vaga.area);
    const bateLocal = localizacoes.length === 0 || localizacoes.includes(vaga.localizacao);
    return bateModelo && bateArea && bateLocal;
  });

  return (
    <>
      <main>
        <div className="conteudo__header">
          <h2>Últimas vagas</h2>
          <div className="conteudo__meta">
            <span>
              {vagasFiltradas.length} {vagasFiltradas.length === 1 ? 'vaga' : 'vagas'} - atualizado {atualizadoEm}
            </span>
            <button type="button" className="btn-atualizar" onClick={atualizarLista}>
              Atualizar
            </button>
          </div>
        </div>

        {vagasFiltradas.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma vaga encontrada</p>
          </div>
        ) : (
          vagasFiltradas.map((vaga) => (
            <VagaCard
              id={vaga.id}
              key={vaga.id}
              empresa={vaga.empresa}
              cargo={vaga.cargo}
              salario={vaga.salario}
              modelo={vaga.modelo}
              area={vaga.area}
              localizacao={vaga.localizacao}
              publicada={vaga.publicada}
            />
          ))
        )}
      </main>

      <aside>
        <div className="conteudo__header">
          <h3>Filtros</h3>
          <a id="btn-limpar" href="#" onClick={limparFiltros}>
            Limpar
          </a>
        </div>

        <div className="conteudo__filter">
          <p>Tipo de vaga</p>
          {opcoesModelo.map((opcao) => (
            <label key={opcao}>
              <input
                className="filtro"
                type="checkbox"
                checked={modelos.includes(opcao)}
                onChange={() => toggleFiltro(modelos, setModelos, opcao)}
              />{' '}
              {opcao}
            </label>
          ))}
        </div>

        <div className="conteudo__filter">
          <p>Área</p>
          {opcoesArea.map((opcao) => (
            <label key={opcao}>
              <input
                className="filtro"
                type="checkbox"
                checked={areas.includes(opcao)}
                onChange={() => toggleFiltro(areas, setAreas, opcao)}
              />{' '}
              {opcao}
            </label>
          ))}
        </div>

        <div className="conteudo__filter">
          <p>Localização</p>
          {opcoesLocal.map((opcao) => (
            <label key={opcao}>
              <input
                className="filtro"
                type="checkbox"
                checked={localizacoes.includes(opcao)}
                onChange={() => toggleFiltro(localizacoes, setLocalizacoes, opcao)}
              />{' '}
              {opcao}
            </label>
          ))}
        </div>
      </aside>
    </>
  );
}

export default Vagas;
