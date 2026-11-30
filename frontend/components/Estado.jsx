export function Carregando() {
  return (
    <div className="grade-cards">
      <div className="card esqueleto" />
      <div className="card esqueleto" />
      <div className="card esqueleto" />
    </div>
  );
}

export function Erro({ onTentar }) {
  return (
    <div className="aviso">
      <h3>Não foi possível conectar com a API</h3>
      <p>
        Veja se o backend está rodando em <code>http://localhost:3001</code> (rode{" "}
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
