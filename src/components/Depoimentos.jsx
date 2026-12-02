const depoimentos = [
  {
    id: 1,
    texto: 'Publiquei duas vagas de front-end na segunda e na sexta já estávamos entrevistando ótimos candidatos.',
    autor: 'Arthur Ruf Hosang Da Costa',
    cargo: 'Tech Recruiter',
  },
  {
    id: 2,
    texto: 'Usei os filtros por área e modelo de trabalho e consegui minha primeira vaga como dev em menos de duas semanas.',
    autor: 'Alexandre Silveira',
    cargo: 'Software Engineer Junior - Ema Software',
  },
  {
    id: 3,
    texto: 'Encontrei uma vaga na minha região sem burocracia, me candidatei direto e hoje faço parte do time.',
    autor: 'Hueslei Soratto Marcon',
    cargo: 'Software Engineer Junior - Betha Sistemas',
  },
];

function Depoimentos() {
  return (
    <div className="depoimentos">
      {depoimentos.map((item) => (
        <div key={item.id} className="depoimento__card">
          <p>{item.texto}</p>
          <strong>{item.autor}</strong>
          <span>{item.cargo}</span>
        </div>
      ))}
    </div>
  );
}

export default Depoimentos;
