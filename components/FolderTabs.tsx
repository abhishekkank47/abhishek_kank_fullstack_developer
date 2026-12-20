import type { CSSProperties } from "react";

const PROJECTS = [
  {
    slug: "tree",
    panelClass: "m-surface",
    title: "BeyondPnl \u2014 trading analytics SaaS",
    body: "Trading journal, analytics dashboard, trading calendar, manual trade tracking and account management \u2014 with broker-independent imports from 90% of Forex, Crypto and Indices CFD brokers.",
    badges: [
      { label: "Next.js + Node.js", cls: "m-badge-2" },
      { label: "MongoDB + Redis", cls: "m-badge-3" },
      { label: "Razorpay", cls: "m-badge" },
    ],
    img: {
      src: "https://images.unsplash.com/photo-1651341050677-24dba59ce0fd?auto=format&fit=crop&w=800&q=60",
      alt: "An analytics dashboard with charts",
      bg: "#1b1b1b",
    },
    settle: { from: "-6.5deg", to: "-1.5deg" },
  },
  {
    slug: "records",
    panelClass: "m-surface-3",
    title: "Ridesharing backend",
    body: "OIDC authentication with WhatsApp OTP, event-driven trip and transaction workflows on RabbitMQ, MQTT telemetry for IoT e-bikes and administrative operations for a real-time ridesharing platform.",
    badges: [
      { label: "Node.js + PostgreSQL", cls: "m-badge" },
      { label: "RabbitMQ + MQTT", cls: "m-badge-3" },
      { label: "TypeScript", cls: "m-badge-2" },
    ],
    img: {
      src: "https://images.unsplash.com/photo-1587937533522-b2294fd611f5?auto=format&fit=crop&w=800&q=60",
      alt: "Server racks in a data centre",
      bg: "#404040",
    },
    settle: { from: "-5deg", to: "0deg" },
  },
  {
    slug: "maps",
    panelClass: "m-surface-4",
    title: "Social media platform \u2014 microservices",
    body: "Independent user identity, post management and media services behind their own APIs, containerised and wired for CI/CD.",
    badges: [
      { label: "Node.js + Express.js", cls: "m-badge" },
      { label: "MongoDB + Redis", cls: "m-badge-2" },
      { label: "Docker + CI/CD", cls: "m-badge-3" },
    ],
    img: {
      src: "https://images.unsplash.com/photo-1675352161865-27816c76141a?auto=format&fit=crop&w=800&q=60",
      alt: "A laptop showing code on a desk",
      bg: "#262626",
    },
    settle: { from: "-5deg", to: "0deg" },
  },
  {
    slug: "story",
    panelClass: "folder__light",
    title: "Pet e-commerce platform",
    body: "Authenticated shopping with role-based authorisation, an admin panel for categories and products, and a cart built on React Context.",
    badges: [
      { label: "React.js + Node.js", cls: "m-badge" },
      { label: "MongoDB + DaisyUI", cls: "m-badge-2" },
      { label: "Vercel + Render", cls: "m-badge-3" },
    ],
    img: {
      src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=60",
      alt: "A shop front with products on display",
      bg: "#8c8c73",
    },
    settle: { from: "-5deg", to: "0deg" },
  },
];

export default function FolderTabs() {
  return (
    <div className="folder__set">
      {PROJECTS.map((p) => (
        <div key={p.slug} className={`folder__panel ${p.panelClass}`}>
          <div
            className="folder__photo m-stamp"
            data-8b-motion="settle"
            data-8b-enter="90%"
            style={
              {
                "--settle-rotate-from": p.settle.from,
                "--settle-rotate-to": p.settle.to,
              } as CSSProperties
            }
          >
            <img
              style={{ background: p.img.bg }}
              src={p.img.src}
              alt={p.img.alt}
              width={800}
              height={600}
              loading="lazy"
            />
          </div>
          <div className="folder__copy">
            <h3 className="m-text-6">{p.title}</h3>
            <p className="m-text">{p.body}</p>
            <ul className="folder__inc">
              {p.badges.map((b) => (
                <li key={b.label} className={b.cls}>
                  {b.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
