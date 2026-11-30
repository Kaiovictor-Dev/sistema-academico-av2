"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";

// dropdown feito na mao no lugar do <select> padrao do navegador
export default function Select({ valor, opcoes, onChange, placeholder }) {
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);
  const [paraCima, setParaCima] = useState(false);
  const caixa = useRef(null);

  // fecha quando clica fora
  useEffect(() => {
    function clicouFora(e) {
      if (caixa.current && !caixa.current.contains(e.target)) {
        setAberto(false);
      }
    }
    document.addEventListener("mousedown", clicouFora);
    return () => document.removeEventListener("mousedown", clicouFora);
  }, []);

  // mantem a opcao marcada pelo teclado visivel dentro da lista
  useEffect(() => {
    if (aberto) {
      caixa.current.querySelector(".ativa")?.scrollIntoView({ block: "nearest" });
    }
  }, [aberto, ativo]);

  function abrir() {
    // se nao tem espaco embaixo, a lista abre pra cima
    const espaco = window.innerHeight - caixa.current.getBoundingClientRect().bottom;
    setParaCima(espaco < 260);
    setAtivo(Math.max(0, opcoes.indexOf(valor)));
    setAberto(true);
  }

  function escolher(opcao) {
    onChange(opcao);
    setAberto(false);
  }

  function teclado(e) {
    if (e.key === "Escape" && aberto) {
      // evita que o Esc feche o modal junto
      e.stopPropagation();
      e.nativeEvent.stopPropagation();
      setAberto(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (aberto) setAtivo(Math.min(ativo + 1, opcoes.length - 1));
      else abrir();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (aberto) setAtivo(Math.max(ativo - 1, 0));
      else abrir();
    } else if (e.key === "Enter" && aberto) {
      e.preventDefault();
      escolher(opcoes[ativo]);
    }
  }

  return (
    <div className="select" ref={caixa}>
      <button
        type="button"
        className={`select-botao ${aberto ? "aberto" : ""} ${valor ? "" : "vazio"}`}
        onClick={() => (aberto ? setAberto(false) : abrir())}
        onKeyDown={teclado}
        disabled={opcoes.length === 0}
      >
        <span>{valor || placeholder}</span>
        <ChevronDown size={18} />
      </button>

      {aberto && (
        <ul className={`select-lista ${paraCima ? "cima" : ""}`}>
          {opcoes.map((opcao, i) => (
            <li
              key={opcao}
              className={`select-opcao ${i === ativo ? "ativa" : ""}`}
              onMouseEnter={() => setAtivo(i)}
              onClick={() => escolher(opcao)}
            >
              {opcao}
              {opcao === valor && <Check size={16} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
