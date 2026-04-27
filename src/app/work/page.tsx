"use client";

import Nav from "@/components/Nav";
import { useState } from "react";

const jobs = [
  {
    role: "Software Engineer Intern",
    company: "Klaviyo",
    period: "Jun – Aug 2026",
    tag: "incoming",
    tagColor: "#0071e3",
    accentColor: "#0071e3",
    bullets: [],
    description: "Starting summer 2026.",
  },
  {
    role: "Founding Engineer",
    company: "PathoTrace",
    period: "Oct 2025 – Present",
    tag: "current",
    tagColor: "#34c759",
    accentColor: "#34c759",
    bullets: [
      "Built a mobile app (React Native + FastAPI) delivering real-time pathogen risk scores with <2s latency",
      "OpenCV computer vision pipeline — adaptive white balance & CLAHE for contamination quantification",
      "Secured $80K in funding · 1st of 100+ teams at Best of Student Startups & The President's Buckeye Accelerator",
      "Collaborated with scientists, engineers, & VCs to define product roadmap",
    ],
    description: "Building food safety AI from 0→1.",
  },
  {
    role: "Software Engineer Intern",
    company: "AwareAbility Technologies",
    period: "May – Aug 2025",
    tag: null,
    tagColor: "",
    accentColor: "#ff9f0a",
    bullets: [
      "Converted simulation workflows to Python — cut processing from 20+ min to under 5 seconds",
      "Built interactive C++ visualizations across 30+ simulation parameters",
      "Unit & integration tests with docs to improve reliability and onboarding",
    ],
    description: "Simulation engineering & visualization.",
  },
  {
    role: "AI/ML Research Intern",
    company: "Wexner Medical Center",
    period: "May – Aug 2025",
    tag: null,
    tagColor: "",
    accentColor: "#ff375f",
    bullets: [
      "Placed 18th globally — 2025 PhysioNet Challenge (200+ teams), Chagas disease detection from 100k+ ECGs",
      "Modular feature extraction system with PCA-based dimensionality reduction",
      "XGBoost pipeline with hybrid feature selection — 9.75× improvement in patient prioritization",
    ],
    description: "ML for cardiac disease detection.",
  },
  {
    role: "Web Development Instructor",
    company: "Kode With Klossy",
    period: "Mar – Aug 2025",
    tag: null,
    tagColor: "",
    accentColor: "#bf5af2",
    bullets: [
      "Taught HTML, CSS, & JS to 60+ students of varying skill levels",
      "Led Culture of Tech discussions with industry partners including Apple and Disney",
    ],
    description: "Teaching the next generation.",
  },
  {
    role: "Teaching Assistant — Data Structures & Algorithms",
    company: "The Ohio State University",
    period: "Jan 2025 – Present",
    tag: "current",
    tagColor: "#34c759",
    accentColor: "#5856d6",
    bullets: [
      "Supported 140+ students through office hours and personalized feedback",
    ],
    description: "Helping students crack DSA.",
  },
];

function JobCard({ job }: { job: typeof jobs[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #e8e8ed",
        borderRadius: "16px",
        overflow: "hidden",
        transition: "box-shadow 0.2s",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.boxShadow =
          "0 4px 24px rgba(0,0,0,0.06)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.boxShadow = "none")
      }
    >
      {/* Color accent bar */}
      <div
        style={{ height: "3px", background: job.accentColor, opacity: 0.8 }}
      />

      <div style={{ padding: "24px 28px" }}>
        {/* Header row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "12px",
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
                marginBottom: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "#1d1d1f",
                  letterSpacing: "-0.02em",
                }}
              >
                {job.role}
              </span>
              {job.tag && (
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: job.tagColor,
                    background: `${job.tagColor}18`,
                    padding: "2px 9px",
                    borderRadius: "999px",
                  }}
                >
                  {job.tag}
                </span>
              )}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 500,
                  color: job.accentColor,
                }}
              >
                {job.company}
              </span>
              <span style={{ fontSize: "13px", color: "#ababab" }}>
                · {job.period}
              </span>
            </div>
          </div>

          {job.bullets.length > 0 && (
            <button
              onClick={() => setOpen(!open)}
              style={{
                border: "1px solid #e8e8ed",
                borderRadius: "999px",
                padding: "5px 14px",
                fontSize: "12px",
                color: "#6e6e73",
                background: "transparent",
                cursor: "pointer",
                transition: "all 0.15s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#f5f5f7";
                e.currentTarget.style.color = "#1d1d1f";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#6e6e73";
              }}
            >
              {open ? "less ↑" : "more ↓"}
            </button>
          )}
        </div>

        {/* Description */}
        <p
          style={{
            marginTop: "8px",
            fontSize: "13px",
            color: "#6e6e73",
            fontStyle: "italic",
          }}
        >
          {job.description}
        </p>

        {/* Expandable bullets */}
        {open && (
          <ul
            style={{
              marginTop: "16px",
              paddingTop: "16px",
              borderTop: "1px solid #f0f0f5",
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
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
                    color: job.accentColor,
                    fontWeight: 600,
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
    </div>
  );
}

export default function Work() {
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
              Work.
            </h1>
            <p
              style={{
                marginTop: "16px",
                fontSize: "16px",
                color: "#6e6e73",
                maxWidth: "480px",
                lineHeight: 1.6,
              }}
            >
              Places I&apos;ve shipped code, run experiments, and learned a lot.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              animation: "fadeUp 0.7s ease 0.1s both",
            }}
          >
            {jobs.map((job) => (
              <JobCard key={job.company + job.role} job={job} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
