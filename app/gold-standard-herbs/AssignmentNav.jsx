"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./application.module.css";

const assignments = [
  { id: "video", label: "01. Introduction Video" },
  { id: "blog", label: "02. 300-Word Blog Post" },
  { id: "social-post", label: "03. Value-Forward Social Post" },
];

export default function AssignmentNav() {
  const nav = useRef(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const bounds = nav.current?.getBoundingClientRect();
      if (!bounds || bounds.top > 1) {
        setActive("");
        return;
      }
      const marker = bounds.bottom + 30;
      let current = "";
      for (const { id } of assignments) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      }
      const approach = document.getElementById("approach");
      if (approach && approach.getBoundingClientRect().top <= marker) current = "";
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  function navigate(event, id) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    if (window.location.hash !== "#" + id) window.history.pushState(null, "", "#" + id);
    setActive(id);
    section.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <nav className={styles.assignmentNav} ref={nav} aria-label="Application assignments">
      <div className={styles.assignmentNavInner}>
        {assignments.map(({ id, label }) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={(event) => navigate(event, id)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
