"use client";

import Nav from "@/components/Nav";
import Link from "next/link";

const funFacts = [
  "i make playlists for every mood imaginable",
  "currently learning to make sourdough",
  "will talk your ear off about formula 1",
  "coffee shop regular in every city i visit",
];

const skills = [
  { name: "Python", color: "#3b82f6" },
  { name: "TypeScript", color: "#0071e3" },
  { name: "React / Next.js", color: "#5856d6" },
  { name: "FastAPI", color: "#34c759" },
  { name: "LangGraph", color: "#bf5af2" },
  { name: "PyTorch", color: "#ff375f" },
  { name: "OpenCV", color: "#ff9f0a" },
  { name: "AWS / GCP", color: "#5ac8fa" },
  { name: "Docker", color: "#0071e3" },
  { name: "PostgreSQL", color: "#34c759" },
];

const currently = [
  { label: "building", value: "PathoTrace — food safety AI", color: "#ff375f" },
  { label: "interning", value: "Klaviyo — Jun 2026", color: "#0071e3" },
  { label: "teaching", value: "DSA @ Ohio State", color: "#34c759" },
  { label: "leading", value: "AI Club CTO", color: "#bf5af2" },
];

export default function About() {
  const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];

  return (
    <>
      <Nav />
      <main style={{ paddingTop: "52px", minHeight: "100vh", background: "#ffffff" }}>
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "64px 32px 96px",
          }}
        >
          {/* Hero heading */}
          <div style={{ marginBottom: "48px", animation: "fadeUp 0.6s ease forwards" }}>
            <h1
              style={{
                fontSize: "clamp(56px, 8vw, 88px)",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 0.95,
                color: "#1d1d1f",
              }}
            >
              About.
            </h1>
          </div>

          {/* Bento grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "auto",
              gap: "12px",
              animation: "fadeUp 0.7s ease 0.1s both",
            }}
          >
            {/* Bio — spans 2 cols */}
            <div
              style={{
                gridColumn: "span 2",
                background: "#f5f5f7",
                borderRadius: "20px",
                padding: "32px",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(18px, 2.5vw, 22px)",
                  lineHeight: 1.55,
                  color: "#1d1d1f",
                  fontWeight: 400,
                  letterSpacing: "-0.015em",
                }}
              >
                Hey, I&apos;m Cynthia — a CS student at Ohio State studying the
                intersection of{" "}
                <span style={{ color: "#0071e3", fontWeight: 500 }}>
                  computer science
                </span>{" "}
                and{" "}
                <span style={{ color: "#5856d6", fontWeight: 500 }}>business</span>.
                I care about building software that actually ships and actually matters.
              </p>
              <p
                style={{
                  marginTop: "16px",
                  fontSize: "15px",
                  color: "#6e6e73",
                  lineHeight: 1.6,
                }}
              >
                From founding a startup to winning hackathons to placing 18th globally in
                a ML competition — I like to throw myself into things and figure it out.
              </p>
            </div>

            {/* Fun fact card */}
            <div
              style={{
                background: "#ffd60a",
                borderRadius: "20px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(0,0,0,0.5)",
                }}
              >
                fun fact
              </span>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: 500,
                  color: "#000",
                  lineHeight: 1.4,
                  marginTop: "12px",
                }}
              >
                {randomFact}
              </p>
            </div>

            {/* Currently */}
            <div
              style={{
                gridColumn: "1 / 2",
                background: "#1d1d1f",
                borderRadius: "20px",
                padding: "28px",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                  display: "block",
                  marginBottom: "20px",
                }}
              >
                currently
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {currently.map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        color: item.color,
                        background: `${item.color}22`,
                        padding: "2px 8px",
                        borderRadius: "999px",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        marginTop: "1px",
                      }}
                    >
                      {item.label}
                    </span>
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)", lineHeight: 1.4 }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div
              style={{
                gridColumn: "2 / 4",
                background: "#f5f5f7",
                borderRadius: "20px",
                padding: "28px",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#ababab",
                  display: "block",
                  marginBottom: "16px",
                }}
              >
                stack
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {skills.map((s) => (
                  <span
                    key={s.name}
                    style={{
                      fontSize: "13px",
                      color: s.color,
                      background: `${s.color}15`,
                      border: `1px solid ${s.color}30`,
                      padding: "5px 14px",
                      borderRadius: "999px",
                      fontWeight: 500,
                    }}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div
              style={{
                gridColumn: "span 3",
                background: "#0071e3",
                borderRadius: "20px",
                padding: "28px 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <p style={{ fontSize: "18px", fontWeight: 600, color: "#fff", letterSpacing: "-0.02em" }}>
                Let&apos;s connect.
              </p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {[
                  { label: "github →", href: "https://github.com/cynthia-song5" },
                  { label: "linkedin →", href: "https://linkedin.com/in/cynthia-song-/" },
                  { label: "email →", href: "mailto:cynthiasong2006@gmail.com" },
                ].map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#0071e3",
                      background: "#fff",
                      padding: "7px 18px",
                      borderRadius: "999px",
                      transition: "opacity 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Nav hint */}
          <div
            style={{
              marginTop: "40px",
              display: "flex",
              gap: "12px",
              animation: "fadeIn 0.8s ease 0.3s both",
            }}
          >
            <Link
              href="/work"
              style={{
                fontSize: "14px",
                color: "#6e6e73",
                border: "1px solid #e8e8ed",
                borderRadius: "999px",
                padding: "8px 20px",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#1d1d1f";
                e.currentTarget.style.borderColor = "#1d1d1f";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#6e6e73";
                e.currentTarget.style.borderColor = "#e8e8ed";
              }}
            >
              work →
            </Link>
            <Link
              href="/projects"
              style={{
                fontSize: "14px",
                color: "#6e6e73",
                border: "1px solid #e8e8ed",
                borderRadius: "999px",
                padding: "8px 20px",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#1d1d1f";
                e.currentTarget.style.borderColor = "#1d1d1f";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#6e6e73";
                e.currentTarget.style.borderColor = "#e8e8ed";
              }}
            >
              projects →
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
