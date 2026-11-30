// Mostra a ultima requisicao feita a API, para ficar claro o que cada clique faz.
// log = { metodo, url, status, ok } ou null
export default function PainelApi({ log }) {
  return (
    <div className="painel-api" aria-live="polite">
      <span className="painel-rotulo">Última requisição à API</span>
      {log ? (
        <p className="painel-linha">
          <b className={`metodo metodo-${log.metodo}`}>{log.metodo}</b>
          <code>{log.url}</code>
          <span className={log.ok ? "status-ok" : "status-erro"}>
            {log.status ? `${log.status} ${log.ok ? "OK" : "erro"}` : "sem resposta"}
          </span>
        </p>
      ) : (
        <p className="painel-linha painel-vazio">Nenhuma ainda.</p>
      )}
    </div>
  );
}
