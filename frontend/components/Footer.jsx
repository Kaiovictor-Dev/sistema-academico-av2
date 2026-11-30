const grupo = [
  { nome: "Francisco Thomas de Souza Rodrigues", ra: "56054500" },
  { nome: "Gabriel Minerva Castro", ra: "56054168" },
  { nome: "Kaio Victor Castro Do Carmo", ra: "56054193" },
];

export default function Footer() {
  return (
    <footer className="rodape">
      <div className="rodape-in">
        <p className="rodape-titulo">AV2 Projeto Integrado</p>
        <ul className="rodape-grupo">
          {grupo.map((g) => (
            <li key={g.ra}>
              <span>{g.nome}</span>
              <small>RA {g.ra}</small>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
