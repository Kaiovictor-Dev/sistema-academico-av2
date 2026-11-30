export default function ProfessorCard({ professor }) {
  return (
    <article className="card">
      <p className="card-num">Professor nº {String(professor.id).padStart(3, "0")}</p>
      <h3 className="card-titulo">{professor.nome}</h3>
      <p className="card-texto">{professor.area}</p>
    </article>
  );
}
