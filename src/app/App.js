import React, { useCallback, useEffect, useState } from "react";
import { person } from "../content_option";
import { Header } from "../components/header";
import { Hero } from "../components/hero";
import { Build } from "../components/build";
import { Work, FIRST } from "../components/work";
import { About } from "../components/about";
import { Contact } from "../components/contact";
import { Search } from "../components/search";

export default function App() {
  // What the work section shows. `jump` asks it to scroll to a project, or to
  // its own heading, once the new cards are on the page.
  const [view, setView] = useState({ topic: "All", expanded: false, jump: null });
  const [searching, setSearching] = useState(false);

  const showProject = useCallback((index) => {
    setView((v) => ({ topic: "All", expanded: v.expanded || index >= FIRST, jump: { index } }));
  }, []);
  const showTopic = useCallback((topic) => {
    setView((v) => ({ ...v, topic, jump: { index: null } }));
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Header onSearch={() => setSearching(true)} />
      <main>
        <Hero showProject={showProject} showTopic={showTopic} />
        <Build />
        <Work view={view} setView={setView} />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          {person.name}, {person.role}
        </div>
      </footer>
      {searching && <Search onClose={() => setSearching(false)} showProject={showProject} showTopic={showTopic} />}
    </>
  );
}
