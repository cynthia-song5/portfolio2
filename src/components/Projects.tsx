"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Agentic AI Styling Engine",
    award: "1 of 32 from 1,300+ applicants",
    description:
      "GPT-4o agent pipeline that collapses a 6-app shopping workflow into a single prompt — returns shoppable outfits in under 10s.",
    tags: ["Next.js", "FastAPI", "LangGraph", "GPT-4o"],
    href: "#",
    highlight: "35% token cost reduction · 5 parallel tool calls",
  },
  {
    title: "AI Distress Signal Detection",
    award: "1st Place — HackAI 2025",
    description:
      "92% real-time accuracy on hand gesture + facial expression recognition. Automated emergency alerts via Twilio in <3s.",
    tags: ["YOLOv8", "PyTorch", "Twilio"],
    href: "#",
    highlight: "Mixed-precision training · advanced augmentation",
  },
  {
    title: "Elevate",
    award: "Best Overall — IBE Pitch Competition",
    description:
      "Responsive platform connecting parents & students with extracurricular opportunities. Won a $5,000 investor scholarship.",
    tags: ["TypeScript", "Node.js", "PostgreSQL", "OAuth"],
    href: "#",
    highlight: "$5K investor scholarship",
  },
];

function ProjectCard({
  project,
  delay,
}: {
  project: (typeof projects)[0];
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#f9f9fb" : "#ffffff",
        border: "1px solid",
        borderColor: hovered ? "#d0d0d8" : "#e8e8ed",
        borderRadius: "16px",
        padding: "28px",
        cursor: "pointer",
        transition: "all 0.25s ease",
        transform: visible
          ? hovered
            ? "translateY(-2px)"
            : "none"
          : "translateY(24px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
        boxShadow: hovered
          ? "0 8px 32px rgba(0,0,0,0.06)"
          : "0 1px 4px rgba(0,0,0,0.03)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "12px",
        }}
      >
        <h3
          style={{
            fontSize: "17px",
            fontWeight: 600,
            color: "#1d1d1f",
            letterSpacing: "-0.02em",
          }}
        >
          {project.title}
        </h3>
        <span
          style={{
            fontSize: "11px",
            color: "#0066cc",
            background: "rgba(0,102,204,0.08)",
            padding: "3px 10px",
            borderRadius: "999px",
            fontWeight: 500,
            whiteSpace: "nowrap",
            marginLeft: "12px",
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

      <div
        style={{
          padding: "10px 14px",
          background: "#f5f5f7",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <p style={{ fontSize: "12px", color: "#6e6e73" }}>
          <span style={{ color: "#1d1d1f", fontWeight: 500 }}>↳ </span>
          {project.highlight}
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: "11px",
              color: "#6e6e73",
              background: "transparent",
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
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="projects"
      style={{ padding: "80px 32px 120px", background: "#f5f5f7" }}
    >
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
            Projects
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
