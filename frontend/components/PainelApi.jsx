// mostra as ultimas chamadas feitas na API (a mais recente fica em cima)
export default function PainelApi({ historico }) {
  return (
    <div className="painel-api">
      <span className="painel-rotulo">Últimas requisições</span>

      {historico.length === 0 ? (
        <p className="painel-vazio">Nenhuma ainda.</p>
      ) : (
        <ul className="painel-lista">
          {historico.map((r, i) => (
            <li key={i} className={i > 0 ? "antiga" : ""}>
              <b className="metodo">{r.metodo}</b>
              <code>{r.url}</code>
              <span className={r.ok ? "status-ok" : "status-erro"}>
                {r.status ? `${r.status} ${r.ok ? "OK" : "erro"}` : "sem resposta"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
