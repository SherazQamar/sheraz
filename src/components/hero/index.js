import React, { useEffect, useRef, useState } from "react";
import { intro, projects, topics } from "../../content_option";
import { calm, mouse, onPaint } from "../../lib/motion";
import { createOrbit } from "./orbit";
import "./style.css";

const LETTERS = "abcdefhknopsuvxz";

// Shows a word, shuffling its letters into place each time it changes.
function useScramble(word) {
  const [text, setText] = useState(word);
  useEffect(() => {
    if (calm) {
      setText(word);
      return undefined;
    }
    let settled = 0;
    const timer = setInterval(() => {
      settled += 0.8;
      const letters = [...word].map((c, i) =>
        i < settled || c === " " ? c : LETTERS[Math.floor(Math.random() * LETTERS.length)]
      );
      setText(letters.join(""));
      if (settled >= word.length) clearInterval(timer);
    }, 34);
    return () => clearInterval(timer);
  }, [word]);
  return text;
}

export function Hero({ showProject, showTopic }) {
  const canvas = useRef(null);
  const dots = useRef(null);
  const orbit = useRef(null);
  // The selection is a project or a topic, plus the topic that sets the headline.
  const [pick, setPick] = useState({ project: 0, topic: projects[0].topics[0] });
  const [touring, setTouring] = useState(!calm);

  useEffect(() => {
    orbit.current = createOrbit(canvas.current, { onPick: setPick, onTour: setTouring, onOpen: showProject });
    return () => orbit.current.destroy();
  }, [showProject]);

  useEffect(() => {
    if (calm) return undefined;
    return onPaint(() => {
      const y = ((window.scrollY * 0.3) % 32) - mouse.y * 26;
      dots.current.style.transform = `translate(${-mouse.x * 26}px, ${y}px)`;
    });
  }, []);

  const { headline } = topics.find((t) => t.name === pick.topic);
  const word = useScramble(headline);
  const isTopic = pick.project === null;
  const project = isTopic ? null : projects[pick.project];
  const count = projects.filter((p) => p.topics.includes(pick.topic)).length;

  return (
    <section className="hero" id="top">
      <div className="hero__dots" ref={dots} />
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1>
            I build{" "}
            <button className="hero__word" aria-label={headline} title="Show another" onClick={() => orbit.current.next()}>
              {word}
            </button>{" "}
            end to end
          </h1>
          <p>{intro.text}</p>
          <div className="btns">
            <a className="btn" href="#contact">
              Start a project
            </a>
            <a className="btn btn--light" href="#work">
              See my work
            </a>
          </div>
        </div>
        <div>
          <div className="hero__orbit">
            <canvas
              ref={canvas}
              role="img"
              aria-label="Projects and topics orbiting a screen that shows the selected project. The same projects are listed under Work."
            />
          </div>
          <div className="hero__info">
            <span aria-live={touring ? "off" : "polite"}>
              {isTopic
                ? `${pick.topic}: ${count} ${count === 1 ? "project" : "projects"}`
                : `${project.name}. ${project.description}`}
            </span>
            <div className="hero__actions">
              {!calm && (
                <button className="hero__tour" onClick={() => orbit.current.setTouring(!touring)}>
                  {touring ? "Pause tour" : "Play tour"}
                </button>
              )}
              <button onClick={() => (isTopic ? showTopic(pick.topic) : showProject(pick.project))}>
                {isTopic ? "Show projects" : "View project"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
