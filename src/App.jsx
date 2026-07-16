import { useState, useEffect, useRef } from "react";
import { Code2, Mail, FileText, Terminal, Briefcase, Send, ExternalLink, ChevronRight } from "lucide-react";

const COLORS = {
  bg: "#0B0E14",
  surface: "#131822",
  surfaceHover: "#1B2230",
  border: "#232B38",
  text: "#E6EDF3",
  textDim: "#8B95A5",
  teal: "#4FD8C4",
  amber: "#F2B155",
};

const mono = { fontFamily: "'IBM Plex Mono', monospace" };
const sans = { fontFamily: "'IBM Plex Sans', sans-serif" };

const PROJECTS = [
  {
    name: "Agentic Labeling Triage for RAG Workflows",
    stage: "REASON \u2192 VERIFY",
    tools: "LangGraph, OpenAI API, Anthropic API, Python, React",
    desc: "A multi-step agentic workflow that plans, retrieves via LLM APIs for RAG, and produces tool-verified labeling outputs.",
    metrics: ["~35% reduction in analyst review time", "~90% end-to-end task completion on held-out data"],
  },
  {
    name: "CaDT-Net",
    stage: "MODEL",
    tools: "PyTorch, Python",
    desc: "A cascaded deformable transformer for breast cancer histopathology classification.",
    metrics: ["~97.8% validation accuracy on BreakHis", "Published, ICONIP 2024"],
  },
  {
    name: "DeepSight",
    stage: "MODEL",
    tools: "PyTorch, EfficientNet-B3",
    desc: "An attention-pooled EfficientNet-B3 model for retinal disease classification.",
    metrics: ["Evaluated on ODIR-5K", "Submitted for IEEE review"],
  },
  {
    name: "MedRAG",
    stage: "INGEST \u2192 REASON",
    tools: "LangChain, FAISS, BioMedBERT",
    desc: "A biomedical retrieval-augmented generation system for grounded question answering over medical literature.",
    metrics: ["FAISS-indexed retrieval", "BioMedBERT embeddings"],
  },
  {
    name: "CyberAgent",
    stage: "REASON \u2192 VERIFY",
    tools: "LLM APIs, Python",
    desc: "An agentic LLM pipeline for log anomaly detection, chaining reasoning steps over system logs to flag irregular behavior.",
    metrics: ["Agentic log analysis", "Anomaly flagging pipeline"],
  },
  {
    name: "AutoInsight",
    stage: "REASON \u2192 SHIP",
    tools: "Claude API, LangChain, Plotly",
    desc: "Turns natural language questions into live dashboards, translating intent into queries and Plotly visualizations.",
    metrics: ["Natural language \u2192 dashboard", "Claude API + LangChain"],
  },
  {
    name: "Kanban Board",
    stage: "SHIP",
    tools: "React, TypeScript, Vite, Tailwind, Supabase, Vercel",
    desc: "A full-stack Kanban board built from scratch, covering auth, persistence, and deployment end to end.",
    metrics: ["Full-stack, deployed on Vercel", "Supabase-backed persistence"],
  },
];

const PUBLICATIONS = [
  {
    title: "CaDT-Net: A Cascaded Deformable Transformer for Breast Cancer Histopathology Classification",
    venue: "ICONIP 2024",
    note: "Achieves ~97.8% validation accuracy on the BreakHis dataset.",
  },
  {
    title: "Automated Corrosion Detection System",
    venue: "ICICAT 2024",
    note: "Co-authored with John Deva Prasanna D S and Kuruvella Sai Neeraj.",
  },
];

const NAV = [
  { id: "home", label: "~/home" },
  { id: "projects", label: "~/projects" },
  { id: "publications", label: "~/publications" },
  { id: "experience", label: "~/experience" },
  { id: "contact", label: "~/contact" },
];

function PipelineDiagram() {
  const stages = ["INGEST", "REASON", "VERIFY", "SHIP"];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % stages.length), 1400);
    return () => clearInterval(t);
  }, []);

  return (
    <svg viewBox="0 0 640 140" style={{ width: "100%", maxWidth: 640 }}>
      <style>{`
        .pipe-dash { stroke-dasharray: 6 6; animation: pipeflow 1.2s linear infinite; }
        @keyframes pipeflow { to { stroke-dashoffset: -24; } }
        @media (prefers-reduced-motion: reduce) { .pipe-dash { animation: none; } }
      `}</style>
      {stages.map((s, i) => {
        const x = 70 + i * 170;
        const isActive = i === active;
        return (
          <g key={s}>
            {i < stages.length - 1 && (
              <line
                x1={x + 40}
                y1={70}
                x2={x + 130}
                y2={70}
                stroke={COLORS.border}
                strokeWidth={2}
                className="pipe-dash"
                style={{ stroke: i === active ? COLORS.teal : COLORS.border }}
              />
            )}
            <circle
              cx={x}
              cy={70}
              r={34}
              fill={isActive ? COLORS.teal : COLORS.surface}
              stroke={isActive ? COLORS.teal : COLORS.border}
              strokeWidth={2}
              style={{ transition: "all 0.4s ease" }}
            />
            <text
              x={x}
              y={75}
              textAnchor="middle"
              fontSize="11"
              fill={isActive ? COLORS.bg : COLORS.textDim}
              style={{ ...mono, fontWeight: 600, transition: "fill 0.4s ease" }}
            >
              {s}
            </text>
            <text
              x={x}
              y={125}
              textAnchor="middle"
              fontSize="9"
              fill={COLORS.textDim}
              style={mono}
            >
              0{i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Tag({ children }) {
  return (
    <span
      style={{
        ...mono,
        fontSize: 11,
        color: COLORS.amber,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 4,
        padding: "2px 8px",
        display: "inline-block",
      }}
    >
      {children}
    </span>
  );
}

function ProjectCard({ p }) {
  return (
    <div
      style={{
        background: COLORS.surface,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 8,
        padding: 20,
        transition: "border-color 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = COLORS.teal)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = COLORS.border)}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, gap: 12 }}>
        <h3 style={{ ...mono, color: COLORS.text, fontSize: 16, fontWeight: 600, margin: 0 }}>{p.name}</h3>
        <Tag>{p.stage}</Tag>
      </div>
      <p style={{ ...sans, color: COLORS.textDim, fontSize: 13, marginBottom: 4 }}>{p.tools}</p>
      <p style={{ ...sans, color: COLORS.text, fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>{p.desc}</p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {p.metrics.map((m, i) => (
          <li key={i} style={{ ...sans, color: COLORS.teal, fontSize: 13, marginBottom: 2 }}>
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HomePage({ go }) {
  return (
    <div>
      <p style={{ ...mono, color: COLORS.amber, fontSize: 13, marginBottom: 8 }}>M.S. Computer Science, Applied ML</p>
      <h1 style={{ ...mono, color: COLORS.text, fontSize: 34, fontWeight: 600, margin: "0 0 12px 0", lineHeight: 1.25 }}>
        Jaya Krishna
      </h1>
      <p style={{ ...sans, color: COLORS.textDim, fontSize: 16, lineHeight: 1.7, maxWidth: 560, marginBottom: 32 }}>
        I build end-to-end ML systems &mdash; from data pipelines to production inference &mdash; spanning computer
        vision, NLP, GenAI, and agentic LLM workflows. Published CV researcher, full-stack builder.
      </p>
      <div style={{ marginBottom: 36 }}>
        <PipelineDiagram />
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button
          onClick={() => go("projects")}
          style={{
            ...mono,
            background: COLORS.teal,
            color: COLORS.bg,
            border: "none",
            borderRadius: 6,
            padding: "10px 18px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          View projects <ChevronRight size={14} />
        </button>
        <button
          onClick={() => go("publications")}
          style={{
            ...mono,
            background: "transparent",
            color: COLORS.text,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 6,
            padding: "10px 18px",
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          Read publications
        </button>
      </div>
    </div>
  );
}

function ProjectsPage() {
  return (
    <div>
      <h2 style={{ ...mono, color: COLORS.text, fontSize: 24, marginBottom: 6 }}>Projects</h2>
      <p style={{ ...sans, color: COLORS.textDim, fontSize: 14, marginBottom: 28 }}>
        Tagged by pipeline stage &mdash; ingest, reason, verify, ship.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {PROJECTS.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </div>
  );
}

function PublicationsPage() {
  return (
    <div>
      <h2 style={{ ...mono, color: COLORS.text, fontSize: 24, marginBottom: 24 }}>Publications</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {PUBLICATIONS.map((pub) => (
          <div
            key={pub.title}
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 20 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <FileText size={16} color={COLORS.amber} />
              <Tag>{pub.venue}</Tag>
            </div>
            <h3 style={{ ...mono, color: COLORS.text, fontSize: 15, fontWeight: 600, margin: "0 0 6px 0", lineHeight: 1.5 }}>
              {pub.title}
            </h3>
            <p style={{ ...sans, color: COLORS.textDim, fontSize: 13, margin: 0 }}>{pub.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperiencePage() {
  return (
    <div>
      <h2 style={{ ...mono, color: COLORS.text, fontSize: 24, marginBottom: 6 }}>Experience</h2>
      <p style={{ ...sans, color: COLORS.textDim, fontSize: 14, marginBottom: 24 }}>
        Add your verified internship/work history below &mdash; this section is intentionally left as a template.
      </p>
      <div
        style={{
          background: COLORS.surface,
          border: `1px dashed ${COLORS.border}`,
          borderRadius: 8,
          padding: 24,
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
        }}
      >
        <Briefcase size={20} color={COLORS.textDim} style={{ marginTop: 2 }} />
        <div>
          <p style={{ ...mono, color: COLORS.text, fontSize: 14, marginBottom: 6 }}>[Role] &middot; [Company]</p>
          <p style={{ ...sans, color: COLORS.textDim, fontSize: 13, marginBottom: 10 }}>[Month Year] &ndash; [Month Year]</p>
          <p style={{ ...sans, color: COLORS.textDim, fontSize: 13, lineHeight: 1.6 }}>
            Drop in your real bullet points here &mdash; specific, verifiable, and something you can defend in an
            interview.
          </p>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div>
      <h2 style={{ ...mono, color: COLORS.text, fontSize: 24, marginBottom: 24 }}>Contact</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 420 }}>
        <a
          href="https://github.com/krishking02"
          target="_blank"
          rel="noreferrer"
          style={{
            ...mono,
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: COLORS.text,
            textDecoration: "none",
            background: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 8,
            padding: "12px 16px",
            fontSize: 14,
          }}
        >
          <Code2 size={16} color={COLORS.teal} /> github.com/krishking02
          <ExternalLink size={12} color={COLORS.textDim} style={{ marginLeft: "auto" }} />
        </a>
        <div
          style={{
            ...mono,
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: COLORS.textDim,
            background: COLORS.surface,
            border: `1px dashed ${COLORS.border}`,
            borderRadius: 8,
            padding: "12px 16px",
            fontSize: 14,
          }}
        >
          <Mail size={16} color={COLORS.amber} /> [your email]
        </div>
        <a href="https://www.linkedin.com/in/jaya-krishna-g-398617388/" target="_blank" rel="noreferrer"
          style={{
            ...mono,
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: COLORS.textDim,
            background: COLORS.surface,
            border: `1px dashed ${COLORS.border}`,
            borderRadius: 8,
            padding: "12px 16px",
            fontSize: 14,
          }}
        >
          <Send size={16} color={COLORS.amber} /> linkedin.com/in/jaya-krishna-g
        </a>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [page, setPage] = useState("home");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const pages = {
    home: <HomePage go={setPage} />,
    projects: <ProjectsPage />,
    publications: <PublicationsPage />,
    experience: <ExperiencePage />,
    contact: <ContactPage />,
  };

  return (
    <div style={{ ...sans, background: COLORS.bg, minHeight: "100vh", display: "flex" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        a:focus-visible, button:focus-visible { outline: 2px solid ${COLORS.teal}; outline-offset: 2px; }
      `}</style>

      {/* Sidebar */}
      <div
        style={{
          width: 220,
          minWidth: 220,
          borderRight: `1px solid ${COLORS.border}`,
          padding: "28px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
        className="portfolio-sidebar"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, padding: "0 6px" }}>
          <Terminal size={16} color={COLORS.teal} />
          <span style={{ ...mono, color: COLORS.text, fontSize: 13, fontWeight: 600 }}>jaya@portfolio</span>
        </div>
        {NAV.map((n) => (
          <button
            key={n.id}
            onClick={() => setPage(n.id)}
            style={{
              ...mono,
              textAlign: "left",
              background: page === n.id ? COLORS.surfaceHover : "transparent",
              color: page === n.id ? COLORS.teal : COLORS.textDim,
              border: "none",
              borderRadius: 6,
              padding: "8px 10px",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            {n.label}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "44px 48px", maxWidth: 900 }}>{pages[page]}</div>
    </div>
  );
}
