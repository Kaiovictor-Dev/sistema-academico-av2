export default function Passos({ passos }) {
  return (
    <ol className="passos">
      {passos.map((passo, i) => (
        <li key={i}>
          <span>{i + 1}</span>
          <p>{passo}</p>
        </li>
      ))}
    </ol>
  );
}
