import React, { useEffect, useRef, useState } from "react";
import { projects, topics } from "../../content_option";
import "./style.css";

const goTo = (id) => () => document.getElementById(id).scrollIntoView();
const STACK = "stack react next node openai aws docker sql firebase supabase stripe";

export function Search({ onClose, showProject, showTopic }) {
  const dialog = useRef(null);
  const list = useRef(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const items = [
    ...projects.map((p, i) => ({
      label: p.name,
      note: p.topics.join(", "),
      words: p.description,
      run: () => showProject(i),
    })),
    ...topics.map((t) => ({ label: t.name, note: "Topic", words: t.headline, run: () => showTopic(t.name) })),
    { label: "How I build", note: "Section", words: STACK, run: goTo("build") },
    { label: "About", note: "Section", words: "genvision", run: goTo("about") },
    { label: "Contact", note: "Section", words: "email whatsapp linkedin github upwork hire", run: goTo("contact") },
  ];
  const wanted = query.trim().toLowerCase();
  const hits = items.filter((i) => `${i.label} ${i.note} ${i.words}`.toLowerCase().includes(wanted));

  useEffect(() => {
    const box = dialog.current;
    box.showModal();
    return () => box.close();
  }, []);

  useEffect(() => {
    list.current.querySelector(".is-on")?.scrollIntoView({ block: "nearest" });
  }, [selected, query]);

  const run = (item) => {
    if (!item) return;
    // Close first: closing a dialog moves focus back, which could undo the scroll.
    dialog.current.close();
    onClose();
    item.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = selected + (e.key === "ArrowDown" ? 1 : -1);
      setSelected(Math.max(0, Math.min(hits.length - 1, next)));
    }
    if (e.key === "Enter") {
      e.preventDefault();
      run(hits[selected]);
    }
  };

  return (
    <dialog
      className="search"
      ref={dialog}
      aria-label="Search"
      onCancel={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
    >
      <div className="search__bar">
        <input
          type="text"
          value={query}
          placeholder="Search projects or topics"
          aria-label="Search projects, topics or contact"
          autoComplete="off"
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={onKeyDown}
        />
        <button onClick={onClose}>Close</button>
      </div>
      <div className="search__list" ref={list}>
        {hits.map((item, i) => (
          <button key={`${item.note}-${item.label}`} className={i === selected ? "is-on" : ""} onClick={() => run(item)}>
            <span>{item.label}</span>
            <small>{item.note}</small>
          </button>
        ))}
        {!hits.length && <p>Nothing matches. Try “AI” or “contact”.</p>}
      </div>
    </dialog>
  );
}
