export default function AlunoCard({ aluno, onEditar, onExcluir }) {
  return (
    <article className="card">
      <p className="card-num">Aluno nº {String(aluno.id).padStart(3, "0")}</p>
      <h3 className="card-titulo">{aluno.nome}</h3>
      <p className="card-texto">{aluno.curso}</p>
      {onEditar && onExcluir && (
        <div className="card-acoes">
          <button type="button" onClick={() => onEditar(aluno)} aria-label={`Editar ${aluno.nome}`}>
            Editar
          </button>
          <button
            type="button"
            className="perigo"
            onClick={() => onExcluir(aluno)}
            aria-label={`Excluir ${aluno.nome}`}
          >
            Excluir
          </button>
        </div>
      )}
    </article>
  );
}
