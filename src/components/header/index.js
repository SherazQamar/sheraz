import React, { useEffect, useState } from "react";
import { person } from "../../content_option";
import "./style.css";

const LINKS = [
  ["How I build", "#build"],
  ["Work", "#work"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export function Header({ onSearch }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header__row">
        <a className="header__name" href="#top" onClick={() => setOpen(false)}>
          {person.name}
        </a>
        <nav id="menu" className={`header__links ${open ? "is-open" : ""}`} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <button
          className="header__search"
          onClick={() => {
            setOpen(false);
            onSearch();
          }}
        >
          Search<kbd>Ctrl K</kbd>
        </button>
        <button className="header__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
