"use client";

import { useState } from "react";

type NoteId = "about" | "projects" | "contact";

const SIDEBAR_NOTES: { id: NoteId; title: string; preview: string; time: string }[] = [
  { id: "about",    title: "About Me",        preview: "Hi! I'm Cynthia, a CS + Business...", time: "Mar 30" },
  { id: "projects", title: "Projects",        preview: "Some things I've built",               time: "Mar 30" },
  { id: "contact",  title: "Contact & Links", preview: "cynthiasong2006@gmail.com",            time: "Mar 30" },
];

const jobs = [
  { company: "Klaviyo",                   color: "#E34C3E", initial: "K", role: "Software Engineer Intern",                           period: "Summer 2026",       note: "Incoming summer '26", bullets: [] },
  { company: "PathoTrace",                color: "#2D9A5F", initial: "P", role: "Founding Engineer",                                  period: "Oct 2025 – Present", note: null, bullets: [
    "Built a mobile app (React Native + FastAPI) delivering real-time risk scores with <2s latency",
    "OpenCV pipeline to quantify pathogen contamination with adaptive white balance & CLAHE",
    "Secured $80K in funding · 1st of 100+ teams at Best of Student Startups & President's Buckeye Accelerator",
  ]},
  { company: "AwareAbility Technologies", color: "#5B7FA6", initial: "A", role: "Software Engineer Intern",                           period: "May – Aug 2025",     note: null, bullets: [
    "Cut simulation processing time from 20+ min to <5s by converting workflows to Python",
    "Built interactive C++ visualizations across 30+ simulation parameters",
  ]},
  { company: "Wexner Medical Center",     color: "#C0392B", initial: "W", role: "AI/ML Research Intern",                             period: "May – Aug 2025",     note: null, bullets: [
    "Placed 18th globally, 2025 PhysioNet Challenge (200+ teams), Chagas disease detection from 100k+ ECGs",
    "XGBoost pipeline with hybrid feature selection, 9.75× improvement in patient prioritization",
  ]},
  { company: "Kode With Klossy",          color: "#8E44AD", initial: "K", role: "Web Development Instructor",                         period: "Mar – Aug 2025",     note: null, bullets: [
    "Taught HTML/CSS/JS to 60+ students; led Culture of Tech discussions with Apple & Disney",
  ]},
  { company: "The Ohio State University", color: "#BB0000", initial: "O", role: "Teaching Assistant — Data Structures & Algorithms", period: "Jan 2025 – Present",  note: null, bullets: [
    "Supported 140+ students through office hours and personalized feedback",
  ]},
];

const projects = [
  { title: "Agentic AI Styling Engine",    award: "1 of 32 selected from 1,300+ applicants, Phia Hackathon", href: "#", stack: ["Next.js", "FastAPI", "LangGraph", "GPT-4o"],      desc: "GPT-4o pipeline collapsing a 6-app shopping workflow into one prompt: shoppable outfits in <10s. 35% token cost reduction; 5 of 7 tool calls parallelized via asyncio.gather." },
  { title: "AI Distress Signal Detection", award: "1st Place — HackAI 2025",                                   href: "#", stack: ["YOLOv8", "PyTorch", "Twilio"],                  desc: "92% real-time accuracy on hand gesture + facial expression recognition. Automated emergency alerts via Twilio in <3 seconds." },
  { title: "Elevate",                      award: "Best Overall — IBE Pitch Competition · $5K scholarship",    href: "#", stack: ["TypeScript", "Node.js", "PostgreSQL", "OAuth"], desc: "Platform connecting parents & students with extracurricular opportunities. Won $5,000 from investor panel." },
];

/* ─── Accurate Notes icon SVG ─── */
function NotesIcon({ size = 110 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}>
      <defs>
        <linearGradient id="yg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#D4890A" />
          <stop offset="30%"  stopColor="#F5B800" />
          <stop offset="100%" stopColor="#FFD830" />
        </linearGradient>
        <clipPath id="rc"><rect width="200" height="200" rx="46" /></clipPath>
      </defs>
      {/* White base */}
      <rect width="200" height="200" rx="46" fill="white" />
      {/* Yellow arch — edges at y=90, center at y=72 (upward dome) */}
      <path d="M 0,0 L 200,0 L 200,90 Q 100,72 0,90 Z" fill="url(#yg)" clipPath="url(#rc)" />
      {/* Dots row */}
      {Array.from({ length: 20 }, (_, i) => (
        <circle key={i} cx={10 + i * 9.5} cy={97} r={2} fill="#bbb5a8" />
      ))}
      {/* Ruled lines */}
      <rect x="20" y="120" width="160" height="4.5" rx="2.25" fill="#e0dbd3" />
      <rect x="20" y="146" width="138" height="4.5" rx="2.25" fill="#e0dbd3" />
      <rect x="20" y="172" width="148" height="4.5" rx="2.25" fill="#e0dbd3" />
    </svg>
  );
}

/* ─── Company card ─── */
function JobCard({ job }: { job: (typeof jobs)[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid #e8e4dc" }}>
      <div
        style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 0", cursor: "pointer" }}
        onClick={() => job.bullets.length && setOpen(!open)}
      >
        {/* Company logo placeholder */}
        <div style={{
          width: "44px", height: "44px", borderRadius: "10px", flexShrink: 0,
          background: job.color, display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px", fontWeight: 700, color: "white",
        }}>{job.initial}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: "15px", color: "#1c1c1e" }}>{job.company}</div>
          <div style={{ fontSize: "13px", color: "#6c6c70" }}>{job.role}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <span style={{ fontSize: "13px", color: "#8e8e93" }}>{job.period}</span>
          {job.bullets.length > 0 && (
            <span style={{ fontSize: "11px", color: "#8e8e93" }}>{open ? "▲" : "▼"}</span>
          )}
        </div>
      </div>
      {job.note && !open && (
        <p style={{ fontSize: "13px", color: "#8e8e93", paddingLeft: "58px", marginTop: "-8px", paddingBottom: "12px" }}>
          {job.note}
        </p>
      )}
      {open && (
        <div style={{ paddingLeft: "58px", paddingBottom: "14px", borderTop: "1px solid #f0ece4" }}>
          {job.note && (
            <p style={{ fontSize: "13px", color: "#8e8e93", padding: "8px 0" }}>{job.note}</p>
          )}
          {job.bullets.map((b, i) => (
            <div key={i} style={{ display: "flex", gap: "8px", padding: "4px 0", color: "#3c3c43", fontSize: "14px", lineHeight: 1.5 }}>
              <span style={{ color: "#8e8e93", flexShrink: 0 }}>–</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Note pages ─── */
function AboutNote() {
  const activities = [
    "CTO of the AI Club @ Ohio State",
    "Company Liaison for SASE",
    "Member of ACM-W, Business Builders, and Rewriting the Code",
    "Makes playlists for every mood imaginable",
  ];
  return (
    <div>
      <p style={{ textAlign: "center", color: "#8e8e93", fontSize: "13px", marginBottom: "20px" }}>
        March 30, 2026 at 10:14 PM
      </p>
      <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "16px", color: "#1c1c1e" }}>About Me</h1>
      <p style={{ lineHeight: 1.7, marginBottom: "10px", color: "#1c1c1e", fontSize: "15px" }}>
        Hi! I&apos;m <span style={{ background: "#ffd60a55", borderRadius: "3px", padding: "0 2px" }}>Cynthia</span>, a CS + Business student at Ohio State. I love building things that make an impact.
      </p>
      <p style={{ lineHeight: 1.7, marginBottom: "10px", color: "#1c1c1e", fontSize: "15px" }}>
        I also like moving fast, taking ownership, and learning from others.
      </p>
      <p style={{ lineHeight: 1.7, marginBottom: "28px" }}>
        <span style={{ background: "#d4e8ff", borderRadius: "3px", padding: "2px 6px", fontSize: "15px", fontWeight: 500, color: "#1c1c1e" }}>
          I build things that matter.
        </span>
      </p>

      <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "4px", color: "#1c1c1e" }}>Where I&apos;ve worked</h2>
      <div style={{ marginBottom: "24px" }}>
        {jobs.map((j) => <JobCard key={j.company + j.role} job={j} />)}
        <div style={{ borderTop: "1px solid #e8e4dc" }} />
      </div>

      <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px", color: "#1c1c1e" }}>Non-Coding Activities</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {activities.map((item) => (
          <div key={item} style={{ display: "flex", alignItems: "center", gap: "10px", color: "#3c3c43", fontSize: "15px", lineHeight: 1.5 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: "20px", height: "20px", borderRadius: "50%",
              background: "#e2c97e", flexShrink: 0, fontSize: "11px", fontWeight: 700, color: "#7a5c00",
            }}>✓</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsNote() {
  return (
    <div>
      <p style={{ textAlign: "center", color: "#8e8e93", fontSize: "13px", marginBottom: "20px" }}>March 30, 2026 at 10:25 PM</p>
      <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px", color: "#1c1c1e" }}>Projects</h1>
      <p style={{ lineHeight: 1.7, marginBottom: "24px", color: "#3c3c43", fontSize: "15px" }}>Some things I&apos;ve built.</p>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {projects.map((p, i) => (
          <div key={p.title} style={{ borderTop: i === 0 ? "1px solid #e8e4dc" : undefined }}>
            <div style={{ borderTop: i > 0 ? "1px solid #e8e4dc" : undefined, padding: "16px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                <span style={{ fontWeight: 600, fontSize: "15px", color: "#1c1c1e" }}>
                  {p.title}
                  {p.href !== "#" && <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ marginLeft: "6px", color: "#8e8e93", fontSize: "13px" }}>↗</a>}
                </span>
              </div>
              <p style={{ fontSize: "12px", color: "#8e8e93", marginBottom: "6px" }}>{p.award}</p>
              <p style={{ color: "#3c3c43", fontSize: "14px", lineHeight: 1.6, marginBottom: "10px" }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {p.stack.map((tag) => (
                  <span key={tag} style={{ fontSize: "12px", color: "#636366", background: "#ede9e2", padding: "2px 9px", borderRadius: "5px" }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
        <div style={{ borderTop: "1px solid #e8e4dc" }} />
      </div>
    </div>
  );
}

function ContactNote() {
  const links = [
    { label: "email",    value: "cynthiasong2006@gmail.com",      href: "mailto:cynthiasong2006@gmail.com" },
    { label: "linkedin", value: "linkedin.com/in/cynthia-song-/", href: "https://linkedin.com/in/cynthia-song-/" },
    { label: "github",   value: "github.com/cynthia-song5",       href: "https://github.com/cynthia-song5" },
  ];
  return (
    <div>
      <p style={{ textAlign: "center", color: "#8e8e93", fontSize: "13px", marginBottom: "20px" }}>March 30, 2026 at 10:38 PM</p>
      <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px", color: "#1c1c1e" }}>Contact & Links</h1>
      <p style={{ lineHeight: 1.7, marginBottom: "24px", color: "#3c3c43", fontSize: "15px" }}>Always down to chat about anything.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {links.map((l) => (
          <div key={l.label} style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: "#8e8e93", width: "56px", textAlign: "right", flexShrink: 0 }}>{l.label}</span>
            <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{ color: "#1c69d4", fontSize: "14px" }}>{l.value}</a>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Toolbar icons ─── */
function TIcon({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", color: "#8e8e93", cursor: "default", userSelect: "none" }}>
      {children}
    </span>
  );
}
const ComposeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 2.5l2.5 2.5-7.5 7.5H3.5V10L11 2.5z"/>
    <path d="M9.5 4l2.5 2.5"/>
  </svg>
);
const TextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <text x="1" y="13" fontSize="12" fontWeight="600" fontFamily="-apple-system,sans-serif">Aa</text>
  </svg>
);
const ChecklistIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="2,4 3.5,5.5 6,3"/>
    <line x1="8" y1="4.5" x2="14" y2="4.5"/>
    <polyline points="2,8.5 3.5,10 6,7.5"/>
    <line x1="8" y1="9" x2="14" y2="9"/>
    <polyline points="2,13 3.5,14.5 6,12"/>
    <line x1="8" y1="13.5" x2="14" y2="13.5"/>
  </svg>
);
const TableIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <rect x="2" y="2" width="12" height="12" rx="1.5"/>
    <line x1="2" y1="7" x2="14" y2="7"/>
    <line x1="8" y1="2" x2="8" y2="14"/>
  </svg>
);
const ImageIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="12" height="10" rx="1.5"/>
    <circle cx="5.5" cy="6.5" r="1"/>
    <polyline points="2,12 5,8.5 8,11 11,7.5 14,10.5"/>
  </svg>
);
const LinkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6.5 9.5a3 3 0 0 0 4.2 0l2-2a3 3 0 0 0-4.2-4.2L7 4.7"/>
    <path d="M9.5 6.5a3 3 0 0 0-4.2 0l-2 2a3 3 0 0 0 4.2 4.2L9 11.3"/>
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="8" width="8" height="6" rx="1.5"/>
    <path d="M5.5 8V6a2.5 2.5 0 0 1 5 0v2"/>
  </svg>
);
const ShareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2v8M5.5 4.5L8 2l2.5 2.5"/>
    <path d="M4 10v3h8v-3"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <circle cx="7" cy="7" r="4"/>
    <line x1="10.5" y1="10.5" x2="14" y2="14"/>
  </svg>
);
const FolderIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M2 5.5C2 4.67 2.67 4 3.5 4H7l1.5 2H14.5C15.33 6 16 6.67 16 7.5v6c0 .83-.67 1.5-1.5 1.5h-11C2.67 15 2 14.33 2 13.5v-8z" fill="#f5c842" stroke="#d4a017" strokeWidth="0.6"/>
  </svg>
);

/* ─── Notes window ─── */
function NotesWindow({ active, setActive }: { active: NoteId; setActive: (id: NoteId) => void }) {
  return (
    <div style={{
      width: "min(1000px, 100vw)", height: "min(700px, 100vh)",
      borderRadius: "12px", overflow: "hidden",
      boxShadow: "0 32px 96px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.2)",
      display: "flex", flexDirection: "column",
      animation: "windowIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards",
    }}>
      {/* Title bar */}
      <div style={{ background: "#e8e3db", height: "40px", display: "flex", alignItems: "center", padding: "0 16px", flexShrink: 0, borderBottom: "1px solid #cac5bb" }}>
        <div style={{ display: "flex", gap: "7px" }}>
          {["#ff5f57","#febc2e","#28c840"].map((c,i) => <div key={i} style={{ width: "12px", height: "12px", borderRadius: "50%", background: c }} />)}
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "center", fontSize: "13px", fontWeight: 600, color: "#3c3c43", userSelect: "none" }}>Notes</div>
        <div style={{ width: "43px" }} />
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* Sidebar */}
        <div style={{ width: "260px", background: "#ede9e2", borderRight: "1px solid #cac5bb", flexShrink: 0, display: "flex", flexDirection: "column", overflowY: "auto" }}>

          {/* iCloud section */}
          <div style={{ padding: "12px 16px 6px", fontSize: "12px", color: "#8e8e93", fontWeight: 500, userSelect: "none" }}>
            iCloud
          </div>
          <div style={{ margin: "0 8px 4px", borderRadius: "8px", background: "#dbd6ce", padding: "7px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <FolderIcon />
              <span style={{ fontSize: "14px", fontWeight: 600, color: "#1c1c1e" }}>Notes</span>
            </div>
            <span style={{ fontSize: "13px", color: "#8e8e93" }}>{SIDEBAR_NOTES.length}</span>
          </div>

          {/* Previous 30 Days */}
          <div style={{ padding: "10px 16px 4px", fontSize: "12px", fontWeight: 500, color: "#8e8e93", userSelect: "none" }}>
            Previous 30 Days
          </div>

          {/* Note items */}
          {SIDEBAR_NOTES.map((note) => {
            const isActive = active === note.id;
            return (
              <button key={note.id} onClick={() => setActive(note.id)} style={{
                textAlign: "left", padding: "9px 14px",
                background: isActive ? "#e2c97e" : "transparent",
                borderRadius: isActive ? "8px" : "0",
                margin: isActive ? "2px 6px" : "0",
                width: isActive ? "calc(100% - 12px)" : "100%",
                transition: "background 0.1s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1px" }}>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "#1c1c1e" }}>{note.title}</span>
                  <span style={{ fontSize: "11px", color: "#8e8e93", flexShrink: 0, marginLeft: "8px" }}>{note.time}</span>
                </div>
                <p style={{ fontSize: "12px", color: "#636366", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {note.preview}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main content area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#fffef4", overflow: "hidden" }}>

          {/* Toolbar */}
          <div style={{ height: "44px", borderBottom: "1px solid #e8e4dc", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", flexShrink: 0, background: "#fffef4" }}>
            <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
              <TIcon><ComposeIcon /></TIcon>
              <TIcon><TextIcon /></TIcon>
              <TIcon><ChecklistIcon /></TIcon>
              <TIcon><TableIcon /></TIcon>
              <TIcon><ImageIcon /></TIcon>
            </div>
            <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
              <TIcon><LinkIcon /></TIcon>
              <TIcon><LockIcon /></TIcon>
              <TIcon><ShareIcon /></TIcon>
              <TIcon><SearchIcon /></TIcon>
            </div>
          </div>

          {/* Note content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "28px 40px" }}>
            {active === "about"    && <AboutNote />}
            {active === "projects" && <ProjectsNote />}
            {active === "contact"  && <ContactNote />}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main ─── */
export default function Home() {
  const [active, setActive]     = useState<NoteId>("about");
  const [showNotes, setShowNotes] = useState(false);

  return (
    <div style={{
      height: "100vh",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      background: showNotes ? "url('/wallpaper.jpg') center/cover no-repeat" : "#ede9e2",
      position: "relative", overflow: "hidden",
    }}>
      {showNotes ? (
        <NotesWindow active={active} setActive={setActive} />
      ) : (
        /* Landing */
        <button
          onClick={() => setShowNotes(true)}
          style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "12px",
            padding: "20px", transition: "transform 0.15s cubic-bezier(0.34,1.56,0.64,1)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.07)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          onMouseDown={(e)  => (e.currentTarget.style.transform = "scale(0.95)")}
          onMouseUp={(e)    => (e.currentTarget.style.transform = "scale(1.07)")}
        >
          <NotesIcon size={110} />
          <span style={{ fontSize: "14px", color: "#000000", fontWeight: 400 }}>
            click me
          </span>
        </button>
      )}

      <style>{`
        @keyframes windowIn {
          from { opacity: 0; transform: scale(0.97) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);   }
        }
      `}</style>
    </div>
  );
}
