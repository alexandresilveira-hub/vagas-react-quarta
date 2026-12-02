import { useState } from 'react';
import { Link } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';

function PublicarVaga() {
  const [empresa, setEmpresa] = useState('');
  const [cargo, setCargo] = useState('');
  const [salario, setSalario] = useState('');
  const [modelo, setModelo] = useState('');
  const [area, setArea] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  function salvar() { }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !empresa.trim() ||
      !cargo.trim() ||
      !salario.trim() ||
      !modelo ||
      !area ||
      !localizacao
    ) {
      setErro('Preencha todos os campos antes de salvar.');
      setSucesso('');
      return;
    }

    setErro('');
    salvar();
    setSucesso('Vaga publicada com sucesso!');
    setEmpresa('');
    setCargo('');
    setSalario('');
    setModelo('');
    setArea('');
    setLocalizacao('');
  }

  return (
    <div className="page-wrapper">
      <Header />

      <main className="page-container">
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="conteudo__header">
            <h2>Publicar Vaga</h2>
            <Link className="btn-link" to="/home">
              Voltar
            </Link>
          </div>

          <label>
            Empresa
            <input
              className="form__input"
              type="text"
              placeholder="Ex: Betha Sistemas"
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
            />
          </label>

          <label>
            Cargo
            <input
              className="form__input"
              type="text"
              placeholder="Ex: Desenvolvedor Front-end"
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
            />
          </label>

          <label>
            Salário
            <input
              className="form__input"
              type="text"
              placeholder="Ex: R$ 3.500,00"
              value={salario}
              onChange={(e) => setSalario(e.target.value)}
            />
          </label>

          <label>
            Tipo de vaga
            <select
              className="form__input"
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
            >
              <option value="">Selecione...</option>
              <option value="Efetivo">Efetivo</option>
              <option value="Estágio">Estágio</option>
              <option value="Meio período">Meio período</option>
            </select>
          </label>

          <label>
            Área
            <select
              className="form__input"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              <option value="">Selecione...</option>
              <option value="Engenharia">Engenharia</option>
              <option value="Design">Design</option>
              <option value="Gestão">Gestão</option>
            </select>
          </label>

          <label>
            Localização
            <select
              className="form__input"
              value={localizacao}
              onChange={(e) => setLocalizacao(e.target.value)}
            >
              <option value="">Selecione...</option>
              <option value="São Paulo">São Paulo</option>
              <option value="Santa Catarina">Santa Catarina</option>
              <option value="Rio de Janeiro">Rio de Janeiro</option>
            </select>
          </label>

          {erro && <p className="msg-erro">{erro}</p>}
          {sucesso && <p className="msg-sucesso">{sucesso}</p>}

          <button className="btn" type="submit">
            Salvar
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default PublicarVaga;
