"use client";

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const glowX = mouse.x * 100;
  const glowY = mouse.y * 100;

  return (
    <section
      id="top"
      ref={containerRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "#ffffff",
      }}
    >
      {/* Subtle cursor glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(600px circle at ${glowX}% ${glowY}%, rgba(0,102,204,0.04), transparent 60%)`,
          pointerEvents: "none",
          transition: "background 0.1s ease",
        }}
      />

      {/* Dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, #e0e0e5 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "0 24px",
          animation: "fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
        }}
      >
        <p
          style={{
            fontSize: "13px",
            color: "#6e6e73",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "24px",
            fontWeight: 500,
          }}
        >
          cs @ ohio state · class of 2027
        </p>

        <h1
          style={{
            fontSize: "clamp(56px, 10vw, 96px)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            color: "#1d1d1f",
            marginBottom: "28px",
          }}
        >
          Cynthia Song
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#6e6e73",
            maxWidth: "480px",
            margin: "0 auto 48px",
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          building at the intersection of ai & software.
          <br />
          incoming swe intern{" "}
          <span style={{ color: "#1d1d1f", fontWeight: 500 }}>@klaviyo</span>
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "github", href: "https://github.com/cynthia-song5" },
            {
              label: "linkedin",
              href: "https://linkedin.com/in/cynthia-song-/",
            },
            { label: "email", href: "mailto:cynthiasong2006@gmail.com" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                fontSize: "13px",
                color: "#6e6e73",
                border: "1px solid #e8e8ed",
                borderRadius: "999px",
                padding: "8px 20px",
                transition: "all 0.2s ease",
                background: "rgba(255,255,255,0.8)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.color = "#1d1d1f";
                el.style.borderColor = "#1d1d1f";
                el.style.background = "#f5f5f7";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.color = "#6e6e73";
                el.style.borderColor = "#e8e8ed";
                el.style.background = "rgba(255,255,255,0.8)";
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          opacity: 0.4,
        }}
      >
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, transparent, #6e6e73)",
            animation: "scrollPulse 2s ease infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 0.8; transform: scaleY(1.1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
