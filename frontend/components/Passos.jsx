// Passo a passo curto de como testar a pagina
export default function Passos({ passos }) {
  return (
    <ol className="passos">
      {passos.map((p, i) => (
        <li key={i}>
          <span>{i + 1}</span>
          <p>{p}</p>
        </li>
      ))}
    </ol>
  );
}
