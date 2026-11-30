// Mostra as ultimas requisicoes feitas a API, para ficar claro o que cada clique faz.
// historico = [{ metodo, url, status, ok }], da mais recente para a mais antiga
export default function PainelApi({ historico }) {
  return (
    <div className="painel-api" aria-live="polite">
      <span className="painel-rotulo">Últimas requisições à API</span>
      {historico.length === 0 ? (
        <p className="painel-linha painel-vazio">Nenhuma ainda.</p>
      ) : (
        <ul className="painel-lista">
          {historico.map((r, i) => (
            <li key={`${i}-${r.metodo}-${r.url}`} className={`painel-linha ${i > 0 ? "antiga" : ""}`}>
              <b className={`metodo metodo-${r.metodo}`}>{r.metodo}</b>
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
