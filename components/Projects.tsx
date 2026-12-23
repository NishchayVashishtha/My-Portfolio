"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ExternalLink,
  Github,
  Bot,
  Workflow,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Activity,
} from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "SRE-triad-agent — Autonomous Multi-Agent Incident Triage System",
      badge: "Multi-Agent Orchestration • Google ADK + CrewAI + A2A + MCP",
      badgeColor: "bg-emerald-950/80 border-emerald-500/50 text-emerald-300",
      description:
        "A cloud-native multi-agent SRE triage and remediation system architected in Google ADK with parallel ReAct specialists (metrics, traces, logs), an isolated CrewAI Review Board over A2A, MCP telemetry/remediation servers, and HITL auto-rollback.",
      tech: [
        "Google ADK",
        "CrewAI",
        "A2A",
        "MCP",
        "LiteLLM",
        "SQLite",
        "Langfuse",
        "Prometheus",
        "Jaeger",
        "OpenSearch",
        "Docker",
        "Streamlit",
      ],
      flow: [
        "Alert / Fault Trigger",
        "Parallel ReAct Specialists",
        "MCP Telemetry Tools",
        "CrewAI Review Board (A2A)",
        "HITL Approval (RequestInput)",
        "Remediation & Auto-Rollback",
      ],
      highlights: [
        "Architected a cloud-native multi-agent SRE triage workflow in Google ADK using parallel ReAct specialists (metrics, traces, logs), SQLite long-term memory, and FallbackLlm via LiteLLM for rate-limit resilience.",
        "Deployed an isolated CrewAI Review Board over A2A (with local ADK fallback) and exposed telemetry/remediation tools via MCP servers, adding Pydantic validation, evidence-citation checks, and step budgets.",
        "Implemented HITL approval via RequestInput, allowlisted remediation with baseline verification and auto-rollback, Langfuse tracing, and an \"Inside ADK\" Streamlit inspector evaluated across 5 fault scenarios.",
      ],
      metrics: [
        { label: "Orchestration", value: "ADK + CrewAI", sub: "Cross-Framework A2A" },
        { label: "Specialists", value: "3 Parallel ReAct", sub: "Metrics · Traces · Logs" },
        { label: "Safety", value: "HITL + Rollback", sub: "Allowlisted Remediation" },
        { label: "Evaluated", value: "5 Fault Scenarios", sub: "Langfuse + Inside ADK" },
      ],
      github: "https://github.com/NishchayVashishtha/SRE-triad-agent",
      readme: "https://github.com/NishchayVashishtha/SRE-triad-agent#readme",
      liveDemo: "https://sre-triage.35-200-255-32.sslip.io",
      icon: Bot,
      gradient: "from-blue-600 via-cyan-600 to-teal-500",
    },
    {
      title: "OpsRelay — Enterprise Operations & IT Governance Multi-Agent Copilot",
      badge: "Stateful LangGraph • Hybrid RAG • Guardrails & Offline Eval",
      badgeColor: "bg-cyan-950/80 border-cyan-500/50 text-cyan-300",
      description:
        "A 7-node stateful LangGraph copilot automating HR onboarding, IT license governance, and procurement with SQLite checkpointing, Hybrid RAG (ChromaDB + BM25 via RRF), 23 RBAC-scoped MCP tools, PII redaction, and an automated 28-case evaluation harness.",
      tech: [
        "Python",
        "LangGraph",
        "MCP",
        "ChromaDB",
        "BM25",
        "FastAPI",
        "SQLite",
        "Semantic Kernel",
        "Streamlit",
        "Docker",
        "GitHub Actions",
      ],
      flow: [
        "PII & Injection Guardrails",
        "7-Node LangGraph Router",
        "Hybrid RAG (ChromaDB + BM25 RRF)",
        "23 RBAC MCP Tools",
        "Citation Verification",
        "SQLite Checkpoint & Rollback",
      ],
      highlights: [
        "Built a 7-node stateful LangGraph copilot automating HR onboarding, IT license governance, and procurement with SQLite checkpointing, conditional routing, and parallel specialist fan-out.",
        "Implemented Hybrid RAG (ChromaDB cosine + BM25 via RRF) over 26 policy chunks with deterministic citation verification, RBAC-scoped MCP tools (23 handlers), optional Semantic Kernel adapter, and one-click action rollback.",
        "Engineered regex/Luhn PII redaction, prompt-injection scanning, and a 28-case offline eval harness achieving 100% pass rate (28/28), 100% PII redaction, 100% injection blocking, and 100% citation verification.",
      ],
      metrics: [
        { label: "Offline Eval", value: "100% Pass", sub: "28/28 Eval Harness" },
        { label: "Guardrails", value: "100% Blocked", sub: "PII · Injection · Citations" },
        { label: "MCP Tools", value: "23 Handlers", sub: "RBAC-Scoped + Rollback" },
        { label: "State Graph", value: "7 LangGraph Nodes", sub: "SQLite Checkpointing" },
      ],
      github: "https://github.com/NishchayVashishtha/opsrelay",
      readme: "https://github.com/NishchayVashishtha/opsrelay#readme",
      liveDemo: "https://opsrelay-demo.onrender.com",
      icon: Workflow,
      gradient: "from-cyan-600 via-teal-600 to-emerald-600",
    },
    {
      title: "CostGuard — Pre-Deployment LLM Economic Regression Gate",
      badge: "LLM FinOps • CI/CD PR Gates • OpenTelemetry & MCP",
      badgeColor: "bg-indigo-950/80 border-indigo-500/50 text-indigo-300",
      description:
        "A pre-deployment LLM economic regression gate computing ECSO (Effective Cost per Successful Outcome) with exact Decimal arithmetic, a Postgres-backed lease job queue (no Redis), a 10-tool read-only MCP server, and automated CI PR gates.",
      tech: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Alembic",
        "MCP",
        "OpenTelemetry",
        "Jaeger",
        "Docker",
        "Kubernetes",
        "GitHub Actions",
      ],
      flow: [
        "PR-Head Artifact Capture",
        "Postgres Lease Queue",
        "Exact Decimal ECSO Engine",
        "10-Tool Read-Only MCP Investigator",
        "OpenTelemetry / Jaeger Traces",
        "CI Merge Verdict Gate",
      ],
      highlights: [
        "Engineered an economic regression gate computing ECSO (Effective Cost per Successful Outcome) using exact Decimal arithmetic across 3 verdicts (pass/fail/inconclusive), blocking merges on missing or unpriced evidence.",
        "Built a Postgres-backed lease job queue (no Redis), a 10-tool read-only MCP server, and a bounded agentic investigator with grounded citations, prompt-injection defense, and strict call/token/USD spend limits.",
        "Automated CI PR gates judging PR-head artifacts with the base commit's engine/policy; caught a 15× ECSO regression ($0.00023 → $0.00356) on Vertex AI with multi-process OpenTelemetry/Jaeger tracing.",
      ],
      metrics: [
        { label: "Regression Caught", value: "15× ECSO Spike", sub: "$0.00023 → $0.00356" },
        { label: "Arithmetic", value: "Exact Decimal", sub: "Pass / Fail / Inconclusive" },
        { label: "Job Queue", value: "Postgres Lease", sub: "Zero-Redis Architecture" },
        { label: "Investigator", value: "10 MCP Tools", sub: "OTel + Jaeger Tracing" },
      ],
      github: "https://github.com/NishchayVashishtha/CostGuard",
      readme: "https://github.com/NishchayVashishtha/CostGuard#readme",
      liveDemo: "https://costguard-demo.onrender.com",
      icon: ShieldCheck,
      gradient: "from-indigo-600 via-blue-600 to-cyan-500",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-black relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Production-Grade Systems</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Agentic AI</span> Projects
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto">
              End-to-end multi-agent orchestration, Hybrid RAG with guardrails, and pre-deployment LLM economic regression gates
            </p>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative"
              >
                <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-gray-900/95 via-gray-900/80 to-gray-800/80 border border-gray-800 hover:border-cyan-500/40 transition-all shadow-xl">
                  {/* Top Bar with Badge & Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="inline-flex items-center gap-2 px-1 py-1 text-xs font-semibold w-fit">
                      <span className={`px-3 py-1 rounded-full border ${project.badgeColor} font-mono text-[11px]`}>
                        {project.badge}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <motion.a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-semibold shadow-md shadow-emerald-500/20 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                        <span>Live Demo</span>
                        <ExternalLink size={14} />
                      </motion.a>
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/60 hover:bg-gray-800 border border-gray-700 hover:border-cyan-400 text-gray-300 hover:text-white text-xs font-medium transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github size={16} />
                        <span>Source Code</span>
                      </motion.a>
                      <motion.a
                        href={project.readme}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/60 hover:bg-gray-800 border border-gray-700 hover:border-blue-400 text-gray-300 hover:text-white text-xs font-medium transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={14} />
                        <span>Docs</span>
                      </motion.a>
                    </div>
                  </div>

                  {/* Header Title with Icon */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <project.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed mt-2">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Architecture Flow Steps */}
                  <div className="my-5 p-3 rounded-xl bg-black/40 border border-gray-800/80">
                    <div className="text-[11px] font-mono uppercase text-gray-400 mb-2 flex items-center gap-1.5">
                      <Activity size={13} className="text-cyan-400" />
                      <span>System Architecture Flow:</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {project.flow.map((step, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md bg-gray-900 border border-gray-700/80 text-cyan-200 font-mono text-[11px]">
                            {step}
                          </span>
                          {idx < project.flow.length - 1 && (
                            <ArrowRight size={12} className="text-gray-500 flex-shrink-0" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metrics Bar */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-6">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-black/50 border border-gray-800 text-center">
                        <div className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                          {metric.value}
                        </div>
                        <div className="text-xs font-semibold text-gray-200 mt-0.5">{metric.label}</div>
                        <div className="text-[11px] text-gray-400">{metric.sub}</div>
                      </div>
                    ))}
                  </div>

                  {/* Engineering Highlights */}
                  <div className="mb-6">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-1.5">
                      <CheckCircle2 size={14} />
                      <span>Technical Implementation & Outcomes:</span>
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="text-gray-300 text-sm flex items-start gap-2.5">
                          <span className="text-cyan-400 mt-1 flex-shrink-0">▹</span>
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="pt-4 border-t border-gray-800 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-gray-400 font-mono mr-1">Stack:</span>
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-full bg-cyan-950/40 text-cyan-300 border border-cyan-800/40 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* GitHub View More */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-12"
          >
            <motion.a
              href="https://github.com/NishchayVashishtha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gray-900 hover:bg-gray-800 border border-cyan-500/40 text-cyan-300 hover:text-white rounded-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={18} />
              <span>Explore All Repositories on GitHub</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
