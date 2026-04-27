"use client";

import Nav from "@/components/Nav";
import { useState } from "react";

const projects = [
  {
    title: "Agentic AI Styling Engine",
    award: "1 of 32 selected from 1,300+ applicants",
    awardColor: "#bf5af2",
    tagline: "your personal stylist, in one prompt.",
    description:
      "GPT-4o agent pipeline that collapses a 6-app shopping workflow into a single prompt — returns shoppable, personalized outfits in under 10 seconds.",
    highlight: [
      "35% token cost reduction by replacing final LLM step with a deterministic ranker",
      "5 of 7 tool calls parallelized via asyncio.gather — topological dependency dispatch",
      "7 external APIs: virtual try-on (Replicate IDM-VTON), Google OAuth, Supabase, Langfuse",
    ],
    tags: ["Next.js 16", "FastAPI", "LangGraph", "GPT-4o", "Replicate"],
    gradient: "linear-gradient(135deg, #bf5af2 0%, #5856d6 100%)",
    href: "#",
  },
  {
    title: "AI Distress Signal Detection",
    award: "1st Place — HackAI 2025",
    awardColor: "#ff375f",
    tagline: "92% accuracy. emergency alerts in <3 seconds.",
    description:
      "Real-time YOLOv8 pipeline for hand gesture and facial expression recognition — automatically triggers emergency notifications via Twilio.",
    highlight: [
      "92% real-time accuracy with mixed-precision GPU training",
      "Advanced data augmentation across diverse scenarios",
      "Automated Twilio emergency alerts triggered in <3s",
    ],
    tags: ["YOLOv8", "PyTorch", "OpenCV", "Twilio", "Python"],
    gradient: "linear-gradient(135deg, #ff375f 0%, #ff9f0a 100%)",
    href: "#",
  },
  {
    title: "Elevate",
    award: "Best Overall — IBE Pitch Competition · $5K scholarship",
    awardColor: "#34c759",
    tagline: "connecting students with opportunities that fit.",
    description:
      "Full-stack platform matching parents & students with relevant extracurricular businesses — built from concept to launch with a real investor panel.",
    highlight: [
      "Role-based access with Google OAuth + REST APIs",
      "TypeScript, Node.js, PostgreSQL, Figma wireframing",
      "$5,000 scholarship from investor panel",
    ],
    tags: ["TypeScript", "Node.js", "PostgreSQL", "OAuth", "Figma"],
    gradient: "linear-gradient(135deg, #34c759 0%, #5ac8fa 100%)",
    href: "#",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid #e8e8ed",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.1)" : "0 1px 4px rgba(0,0,0,0.04)",
        animation: `fadeUp 0.6s ease ${index * 0.1}s both`,
      }}
    >
      {/* Gradient header */}
      <div
        style={{
          background: project.gradient,
          padding: "28px 28px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "12px",
            marginBottom: "12px",
          }}
        >
          <h2
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {project.title}
          </h2>
          {project.href !== "#" && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "999px",
                padding: "5px 14px",
                whiteSpace: "nowrap",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.15)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
              }}
            >
              view →
            </a>
          )}
        </div>
        <p
          style={{
            fontSize: "14px",
            color: "rgba(255,255,255,0.75)",
            fontStyle: "italic",
          }}
        >
          {project.tagline}
        </p>
      </div>

      {/* Body */}
      <div style={{ padding: "24px 28px", background: "#fff" }}>
        {/* Award badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: `${project.awardColor}12`,
            border: `1px solid ${project.awardColor}30`,
            borderRadius: "999px",
            padding: "4px 12px",
            marginBottom: "16px",
          }}
        >
          <span style={{ fontSize: "11px", color: project.awardColor }}>✦</span>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: project.awardColor,
            }}
          >
            {project.award}
          </span>
        </div>

        <p
          style={{
            fontSize: "14px",
            color: "#6e6e73",
            lineHeight: 1.65,
            marginBottom: "20px",
          }}
        >
          {project.description}
        </p>

        {/* Highlights */}
        <div
          style={{
            background: "#f9f9fb",
            borderRadius: "10px",
            padding: "14px 16px",
            marginBottom: "20px",
          }}
        >
          {project.highlight.map((h, i) => (
            <p
              key={i}
              style={{
                fontSize: "12px",
                color: "#6e6e73",
                lineHeight: 1.55,
                paddingLeft: "14px",
                position: "relative",
                marginBottom: i < project.highlight.length - 1 ? "6px" : 0,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  color: project.awardColor,
                  fontWeight: 700,
                }}
              >
                ↳
              </span>
              {h}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "11px",
                color: "#6e6e73",
                border: "1px solid #e8e8ed",
                padding: "3px 10px",
                borderRadius: "999px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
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
              Projects.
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
              Things I&apos;ve built — hackathons, startups, side projects that got out of hand.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
              gap: "16px",
            }}
          >
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
