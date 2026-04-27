"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" style={{ padding: "120px 32px" }}>
      <div
        ref={ref}
        style={{
          maxWidth: "680px",
          margin: "0 auto",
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
            marginBottom: "32px",
          }}
        >
          About
        </p>

        <p
          style={{
            fontSize: "clamp(22px, 3vw, 28px)",
            lineHeight: 1.5,
            color: "#1d1d1f",
            fontWeight: 400,
            letterSpacing: "-0.02em",
            marginBottom: "32px",
          }}
        >
          I&apos;m a CS student at Ohio State (GPA 3.86) studying the intersection of
          computer science and business. I care about building software that{" "}
          <span style={{ color: "#6e6e73" }}>actually matters.</span>
        </p>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            color: "#6e6e73",
            fontWeight: 400,
          }}
        >
          Currently a founding engineer at{" "}
          <a
            href="#"
            style={{
              color: "#1d1d1f",
              borderBottom: "1px solid #e8e8ed",
              transition: "border-color 0.2s",
            }}
          >
            PathoTrace
          </a>
          , where I&apos;ve helped secure $80K in funding. Incoming SWE intern at Klaviyo.
          On campus, I serve as CTO of the AI Club and TA for Data Structures &amp; Algorithms.
        </p>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {["Python", "TypeScript", "React", "Next.js", "FastAPI", "PyTorch", "LangGraph", "AWS"].map(
            (skill) => (
              <span
                key={skill}
                style={{
                  fontSize: "12px",
                  color: "#6e6e73",
                  background: "#f5f5f7",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  border: "1px solid #e8e8ed",
                }}
              >
                {skill}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
