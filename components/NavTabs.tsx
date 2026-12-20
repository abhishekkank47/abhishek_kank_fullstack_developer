"use client";

import { useEffect, useState } from "react";

const NAV_TABS = [
  { id: "opening", label: "Home", colorClass: "tabs__tab--pale" },
  { id: "case", label: "Skills", colorClass: "tabs__tab--blue" },
  { id: "archives", label: "Stack", colorClass: "tabs__tab--blue" },
  { id: "folder", label: "Projects", colorClass: "tabs__tab--pale" },
  { id: "method", label: "Work", colorClass: "tabs__tab--sage" },
  { id: "contact", label: "Contact", colorClass: "tabs__tab--mauve" },
] as const;

const TAB_IDS = new Set<string>(NAV_TABS.map((t) => t.id));

export default function NavTabs() {
  const [activeId, setActiveId] = useState<string>("opening");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = Array.from(document.querySelectorAll("main > section"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && TAB_IDS.has(entry.target.id)) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-49% 0px -49% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav id="tabs" data-8b-section="navigation" aria-label="Portfolio sections">
      {NAV_TABS.map((tab) => (
        <a
          key={tab.id}
          className={`tabs__tab ${tab.colorClass}`}
          href={`#${tab.id}`}
          aria-current={activeId === tab.id ? "true" : "false"}
        >
          {tab.label}
        </a>
      ))}
    </nav>
  );
}
