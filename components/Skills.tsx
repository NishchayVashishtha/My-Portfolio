"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiSqlite,
  SiStreamlit,
  SiGit,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiPrometheus,
  SiOpentelemetry,
  SiPytest,
  SiSqlalchemy,
  SiPydantic,
} from "react-icons/si";
import {
  Bot,
  Cpu,
  Database,
  Layers,
  Workflow,
  CheckCircle2,
  ShieldCheck,
  Search,
  Server,
  Activity,
  Lock,
  Sparkles,
  GitBranch,
  Terminal,
  Network,
} from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Agentic AI & Orchestration",
      icon: Bot,
      skills: [
        { name: "Google ADK", icon: Bot, color: "#4285F4" },
        { name: "LangGraph", icon: Workflow, color: "#06B6D4" },
        { name: "CrewAI", icon: Network, color: "#F97316" },
        { name: "A2A Protocol", icon: GitBranch, color: "#8B5CF6" },
        { name: "Semantic Kernel", icon: Cpu, color: "#3B82F6" },
        { name: "MCP (Model Context)", icon: Layers, color: "#10B981" },
        { name: "HITL & Rollback", icon: CheckCircle2, color: "#EC4899" },
      ],
    },
    {
      title: "LLMs, RAG & Guardrails",
      icon: ShieldCheck,
      skills: [
        { name: "Gemini API", icon: Sparkles, color: "#4285F4" },
        { name: "LiteLLM", icon: Cpu, color: "#06B6D4" },
        { name: "Hybrid RAG (RRF)", icon: Search, color: "#3B82F6" },
        { name: "ChromaDB & BM25", icon: Database, color: "#A855F7" },
        { name: "Pydantic v2", icon: SiPydantic, color: "#E92063" },
        { name: "PII Redaction", icon: Lock, color: "#10B981" },
        { name: "Injection Defense", icon: ShieldCheck, color: "#F59E0B" },
      ],
    },
    {
      title: "Backend, APIs & Data",
      icon: Server,
      skills: [
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "FastAPI", icon: SiFastapi, color: "#009688" },
        { name: "REST APIs", icon: Server, color: "#06B6D4" },
        { name: "SQLAlchemy", icon: SiSqlalchemy, color: "#D71F00" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "SQLite", icon: SiSqlite, color: "#003B57" },
        { name: "Alembic", icon: Database, color: "#8B5CF6" },
        { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
        { name: "Git", icon: SiGit, color: "#F05032" },
      ],
    },
    {
      title: "Observability, Testing & DevOps",
      icon: Activity,
      skills: [
        { name: "OpenTelemetry", icon: SiOpentelemetry, color: "#F5A800" },
        { name: "Jaeger", icon: Activity, color: "#60D0E4" },
        { name: "Prometheus", icon: SiPrometheus, color: "#E6522C" },
        { name: "Langfuse", icon: Search, color: "#06B6D4" },
        { name: "OpenSearch", icon: Database, color: "#005EB8" },
        { name: "Docker", icon: SiDocker, color: "#2496ED" },
        { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
        { name: "GitHub Actions CI", icon: SiGithubactions, color: "#2088FF" },
        { name: "pytest", icon: SiPytest, color: "#0A9EDC" },
      ],
    },
  ];

  const concepts = [
    "Stateful LangGraph Multi-Agent Workflows",
    "Parallel ReAct Specialists (Google ADK)",
    "Cross-Framework A2A Review Boards (CrewAI)",
    "RBAC-Scoped MCP Tool Servers",
    "Hybrid RAG (ChromaDB Cosine + BM25 via RRF)",
    "Deterministic Citation Verification",
    "Regex / Luhn PII Redaction & Injection Defense",
    "Offline Evaluation Harnesses (92.9% Pass Rate)",
    "Exact Decimal ECSO Economic Regression Gates",
    "Postgres-Backed Lease Job Queues",
    "HITL Approval with Baseline Verification & Auto-Rollback",
    "Multi-Process OpenTelemetry, Jaeger & Langfuse Tracing",
  ];

  return (
    <section id="skills" className="py-20 bg-black/60 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Technical Arsenal</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              Agentic AI <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Stack</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Core engineering stack across multi-agent orchestration, Hybrid RAG, guardrails, backend APIs, and LLM observability
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-800 hover:border-cyan-500/40 transition-all shadow-lg"
              >
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-800">
                  <div className="w-9 h-9 rounded-lg bg-cyan-950/80 border border-cyan-800/60 flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{category.title}</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.04 }}
                      className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-black/60 border border-gray-800/80 hover:border-cyan-500/50 hover:bg-cyan-950/20 transition-all group cursor-default"
                      whileHover={{ y: -3 }}
                    >
                      <skill.icon
                        className="w-7 h-7 group-hover:scale-110 transition-transform"
                        style={{ color: skill.color }}
                      />
                      <span className="text-[11px] font-medium text-gray-300 text-center leading-tight">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Agentic AI Architectural Patterns */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/60 border border-gray-800 text-center"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Agentic Architecture & Production Reliability Patterns
              </span>
            </h3>
            <div className="flex flex-wrap gap-2.5 justify-center max-w-5xl mx-auto">
              {concepts.map((concept, index) => (
                <motion.span
                  key={concept}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.03 }}
                  className="px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs sm:text-sm text-cyan-200 hover:border-cyan-400 hover:bg-cyan-900/30 transition-all cursor-default"
                  whileHover={{ scale: 1.04 }}
                >
                  {concept}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
