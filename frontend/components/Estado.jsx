// Estados de carregamento, erro e lista vazia das paginas de listagem
export function Carregando() {
  return (
    <div className="grade-cards" aria-busy="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="card esqueleto" />
      ))}
    </div>
  );
}

export function Erro({ onTentar }) {
  return (
    <div className="aviso">
      <h3>Não foi possível falar com a API</h3>
      <p>
        Confira se o backend está rodando em <code>http://localhost:3001</code> (
        <code>npm run dev</code> na pasta backend).
      </p>
      <button type="button" className="btn btn-sec" onClick={onTentar}>
        Tentar novamente
      </button>
    </div>
  );
}

export function Vazio({ texto }) {
  return (
    <div className="aviso">
      <p>{texto}</p>
    </div>
  );
}
