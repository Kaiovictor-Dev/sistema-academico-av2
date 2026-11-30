export default function CursoCard({ curso }) {
  return (
    <article className="card">
      <p className="card-num">Curso nº {String(curso.id).padStart(3, "0")}</p>
      <h3 className="card-titulo">{curso.nome}</h3>
      <p className="card-texto">Duração: {curso.duracao}</p>
    </article>
  );
}
