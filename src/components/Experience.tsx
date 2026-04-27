"use client";

import { useEffect, useRef, useState } from "react";

const jobs = [
  {
    role: "Software Engineer Intern",
    company: "Klaviyo",
    period: "Jun – Aug 2026",
    note: "incoming",
    bullets: [],
  },
  {
    role: "Founding Engineer",
    company: "PathoTrace",
    period: "Oct 2025 – Present",
    note: null,
    bullets: [
      "Built a mobile app (React Native, FastAPI) delivering real-time pathogen risk scores with <2s latency",
      "Computer vision pipeline with OpenCV; helped secure $80K in funding & won 1st of 100+ teams at Best of Student Startups",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "AwareAbility Technologies",
    period: "May – Aug 2025",
    note: null,
    bullets: [
      "Cut simulation processing from 20+ min to <5s by converting workflows to Python",
      "Built interactive C++ visualizations across 30+ simulation parameters",
    ],
  },
  {
    role: "AI/ML Research Intern",
    company: "Wexner Medical Center",
    period: "May – Aug 2025",
    note: null,
    bullets: [
      "Placed 18th globally in PhysioNet 2025 Challenge (200+ teams) — Chagas disease detection from 100k+ ECGs",
      "XGBoost pipeline with hybrid feature selection; 9.75× improvement in patient prioritization",
    ],
  },
  {
    role: "Web Development Instructor",
    company: "Kode With Klossy",
    period: "Mar – Aug 2025",
    note: null,
    bullets: [
      "Taught HTML/CSS/JS to 60+ students; led Culture of Tech discussions with Apple, Disney",
    ],
  },
  {
    role: "Teaching Assistant — DSA",
    company: "The Ohio State University",
    period: "Jan 2025 – Present",
    note: null,
    bullets: [
      "Supported 140+ students through office hours and personalized feedback",
    ],
  },
];

function JobRow({ job, delay }: { job: typeof jobs[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        borderTop: "1px solid #e8e8ed",
        padding: "20px 0",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(16px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      <button
        onClick={() => job.bullets.length > 0 && setOpen(!open)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          padding: 0,
          cursor: job.bullets.length > 0 ? "pointer" : "default",
          textAlign: "left",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "16px", fontWeight: 500, color: "#1d1d1f" }}>
              {job.role}
            </span>
            {job.note && (
              <span
                style={{
                  fontSize: "11px",
                  color: "#0066cc",
                  background: "rgba(0,102,204,0.08)",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  fontWeight: 500,
                }}
              >
                {job.note}
              </span>
            )}
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#6e6e73",
              marginTop: "2px",
            }}
          >
            {job.company}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "13px", color: "#ababab", whiteSpace: "nowrap" }}>
            {job.period}
          </span>
          {job.bullets.length > 0 && (
            <span
              style={{
                color: "#ababab",
                fontSize: "12px",
                transition: "transform 0.2s",
                display: "inline-block",
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              ↓
            </span>
          )}
        </div>
      </button>

      {open && job.bullets.length > 0 && (
        <ul
          style={{
            marginTop: "12px",
            paddingLeft: "0",
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          {job.bullets.map((b, i) => (
            <li
              key={i}
              style={{
                fontSize: "14px",
                color: "#6e6e73",
                lineHeight: 1.6,
                paddingLeft: "16px",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  color: "#ababab",
                }}
              >
                ↳
              </span>
              {b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="work" style={{ padding: "80px 32px 120px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <div
          ref={ref}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(16px)",
            transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)",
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
            Work
          </p>
        </div>

        {jobs.map((job, i) => (
          <JobRow key={job.company + job.role} job={job} delay={i * 60} />
        ))}
      </div>
    </section>
  );
}
