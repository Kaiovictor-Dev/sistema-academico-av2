"use client";

import { useState } from "react";
import Select from "./Select";

// campos = [{ nome, rotulo, placeholder, opcoes }]
// se o campo tiver "opcoes" vira o dropdown, senao e um input normal
export default function Formulario({ campos, inicial, rotuloBotao, onEnviar, onCancelar }) {
  const [valores, setValores] = useState(inicial);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar(e) {
    e.preventDefault();

    // o dropdown nao e um input de verdade, entao valida aqui
    const vazio = campos.find((c) => c.opcoes && !valores[c.nome]);
    if (vazio) {
      setErro("Selecione o " + vazio.rotulo.toLowerCase());
      return;
    }

    setEnviando(true);
    setErro("");
    try {
      await onEnviar(valores);
    } catch (err) {
      setErro(err.message);
      setEnviando(false);
    }
  }

  function mudar(nome, valor) {
    setValores({ ...valores, [nome]: valor });
    setErro("");
  }

  return (
    <form onSubmit={enviar} className="form">
      {campos.map((c) =>
        c.opcoes ? (
          <div key={c.nome} className="campo">
            <span>{c.rotulo}</span>
            <Select
              valor={valores[c.nome]}
              opcoes={c.opcoes}
              placeholder={c.placeholder}
              onChange={(v) => mudar(c.nome, v)}
            />
          </div>
        ) : (
          <label key={c.nome} className="campo">
            <span>{c.rotulo}</span>
            <input
              required
              value={valores[c.nome]}
              placeholder={c.placeholder}
              onChange={(e) => mudar(c.nome, e.target.value)}
            />
          </label>
        )
      )}

      {erro && <p className="form-erro">{erro}</p>}

      <div className="form-acoes">
        <button type="button" className="btn btn-sec" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn" disabled={enviando}>
          {enviando ? "Salvando..." : rotuloBotao}
        </button>
      </div>
    </form>
  );
}
