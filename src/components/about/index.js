import React, { useEffect, useRef } from "react";
import { about, person } from "../../content_option";
import { calm, clamp, onPaint } from "../../lib/motion";
import "./style.css";

export function About() {
  const frame = useRef(null);

  // The portrait drifts slower than the page.
  useEffect(() => {
    if (calm) return undefined;
    return onPaint(() => {
      const { top } = frame.current.getBoundingClientRect();
      frame.current.firstChild.style.transform = `translateY(${clamp(top / window.innerHeight, -1, 1) * 9}%)`;
    });
  }, []);

  return (
    <section className="about" id="about">
      <div className="wrap about__grid">
        <div className="about__photo" ref={frame}>
          <img src={person.photo} alt={person.photoAlt} />
        </div>
        <div className="about__text">
          <h2>{about.title}</h2>
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <a className="btn btn--light" href={about.link.url} target="_blank" rel="noopener noreferrer">
            {about.link.label}
          </a>
        </div>
      </div>
    </section>
  );
}
