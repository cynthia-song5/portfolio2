"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { label: "github", href: "https://github.com/cynthia-song5" },
  { label: "linkedin", href: "https://linkedin.com/in/cynthia-song-/" },
  { label: "email", href: "mailto:cynthiasong2006@gmail.com" },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" style={{ padding: "120px 32px 80px" }}>
      <div
        ref={ref}
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          textAlign: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#ababab",
            marginBottom: "24px",
          }}
        >
          Contact
        </p>

        <h2
          style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#1d1d1f",
            marginBottom: "16px",
            lineHeight: 1.1,
          }}
        >
          Let&apos;s build something.
        </h2>

        <p
          style={{
            fontSize: "16px",
            color: "#6e6e73",
            marginBottom: "48px",
            lineHeight: 1.6,
          }}
        >
          Always open to interesting opportunities, collaborations, or just a chat.
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "80px",
          }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "#1d1d1f",
                border: "1px solid #e8e8ed",
                borderRadius: "999px",
                padding: "10px 24px",
                background: "#ffffff",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#1d1d1f";
                el.style.color = "#ffffff";
                el.style.borderColor = "#1d1d1f";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#ffffff";
                el.style.color = "#1d1d1f";
                el.style.borderColor = "#e8e8ed";
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <p style={{ fontSize: "13px", color: "#ababab" }}>
          © {new Date().getFullYear()} Cynthia Song
        </p>
      </div>
    </section>
  );
}
