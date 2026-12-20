import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projects, topics } from "../../content_option";
import { calm, clamp, onPaint, requestPaint, scrollBehavior } from "../../lib/motion";
import "./style.css";

// How many projects show before "Show all".
export const FIRST = 6;

export function Work({ view, setView }) {
  const section = useRef(null);
  const grid = useRef(null);
  const before = useRef(null);
  const [marked, setMarked] = useState(null);

  const visible = (p, i) => (view.topic === "All" ? view.expanded || i < FIRST : p.topics.includes(view.topic));

  // Remember where the cards are, so they can glide to their new places.
  const change = (next) => {
    const cards = [...grid.current.children].filter((c) => !c.hidden);
    before.current = calm ? null : new Map(cards.map((c) => [c, { x: c.offsetLeft, y: c.offsetTop }]));
    setView((v) => ({ ...v, ...next, jump: null }));
  };

  useLayoutEffect(() => {
    const old = before.current;
    before.current = null;
    requestPaint();
    if (!old) return;
    for (const card of grid.current.children) {
      if (card.hidden) continue;
      const from = old.get(card);
      const start = from
        ? { translate: `${from.x - card.offsetLeft}px ${clamp(from.y - card.offsetTop, -700, 700)}px` }
        : { translate: "0 24px", opacity: 0 };
      card.animate([start, { translate: "0 0", opacity: 1 }], { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  }, [view.topic, view.expanded]);

  // Scroll to a project, or to the section, when the orbit or search asks.
  useEffect(() => {
    if (!view.jump) return undefined;
    const { index } = view.jump;
    if (index === null) {
      section.current.scrollIntoView();
      return undefined;
    }
    window.scrollTo({
      top: window.scrollY + grid.current.getBoundingClientRect().top + grid.current.children[index].offsetTop - 96,
      behavior: scrollBehavior,
    });
    setMarked(index);
    const timer = setTimeout(() => setMarked(null), 2600);
    return () => {
      clearTimeout(timer);
      setMarked(null);
    };
  }, [view.jump]);

  // Each card rises a little as it comes into view.
  useEffect(() => {
    if (calm) return undefined;
    return onPaint(() => {
      const top = grid.current.getBoundingClientRect().top;
      const height = window.innerHeight;
      for (const card of grid.current.children) {
        if (card.hidden) continue;
        const below = clamp((top + card.offsetTop - height * 0.7) / (height * 0.3), 0, 1);
        card.style.transform = `translateY(${below * 48}px)`;
      }
    });
  }, []);

  return (
    <section className="work" id="work" ref={section}>
      <div className="wrap">
        <h2>Selected work</h2>
        <div className="work__topics" role="group" aria-label="Filter projects">
          {["All", ...topics.map((t) => t.name)].map((name) => (
            <button key={name} aria-pressed={name === view.topic} onClick={() => change({ topic: name })}>
              {name}
            </button>
          ))}
        </div>
        <div className="work__grid" ref={grid}>
          {projects.map((p, i) => (
            <Card key={p.name} project={p} hidden={!visible(p, i)} marked={marked === i} />
          ))}
        </div>
        {view.topic === "All" && !view.expanded && projects.length > FIRST && (
          <button className="btn btn--dark work__more" onClick={() => change({ expanded: true })}>
            Show all {projects.length} projects
          </button>
        )}
      </div>
    </section>
  );
}

function Card({ project, hidden, marked }) {
  const { name, image, topics: tags, description, link } = project;
  const picture = <img src={image} alt={`Screenshot of ${name}`} />;
  return (
    <article className={`card ${marked ? "is-marked" : ""}`} hidden={hidden}>
      {link ? (
        <a className="card__image" href={link} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
          {picture}
        </a>
      ) : (
        <div className="card__image">{picture}</div>
      )}
      <div className="card__title">
        <h3>{name}</h3>
        <small>{tags.join(", ")}</small>
      </div>
      <p>{description}</p>
      {link && (
        <a className="card__link" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Visit site: ${name}`}>
          Visit site
        </a>
      )}
    </article>
  );
}
