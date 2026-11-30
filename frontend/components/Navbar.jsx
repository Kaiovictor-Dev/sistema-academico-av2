"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Início" },
  { href: "/alunos", label: "Alunos" },
  { href: "/cursos", label: "Cursos" },
  { href: "/professores", label: "Professores" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="navbar">
      <nav className="navbar-in">
        <Link href="/" className="marca">
          Sistema Acadêmico<sup>AV2</sup>
        </Link>
        <ul className="navbar-links">
          {links.map((l) => {
            const ativo = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link href={l.href} className={ativo ? "ativo" : ""}>
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
