import React, { useState } from "react";
import { contact } from "../../content_option";
import "./style.css";

export function Contact() {
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const [user, domain] = contact.email.split("@");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select the address above");
    }
    setTimeout(() => setCopyLabel("Copy email"), 2000);
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>{contact.title}</h2>
        <a className="contact__email" href={`mailto:${contact.email}`}>
          {user}
          <wbr />@{domain}
        </a>
        <div className="btns">
          <button className="btn btn--dark" onClick={copy}>
            {copyLabel}
          </button>
          {contact.links.map((link) => (
            <a key={link.label} className="btn btn--dark" href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
