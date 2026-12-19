"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, ShieldCheck, Activity, Server } from "lucide-react";
import Image from "next/image";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Bot,
      title: "Multi-Agent Orchestration",
      description:
        "Designing stateful agent graphs and parallel ReAct specialists using Google ADK, LangGraph, CrewAI, A2A Protocol, Semantic Kernel, MCP, and HITL with auto-rollback.",
    },
    {
      icon: ShieldCheck,
      title: "Hybrid RAG & Guardrails",
      description:
        "Building Hybrid RAG (ChromaDB cosine + BM25 via RRF) with deterministic citation verification, Pydantic v2 validation, regex/Luhn PII redaction, and prompt-injection defense.",
    },
    {
      icon: Activity,
      title: "LLM Evaluation & FinOps",
      description:
        "Shipping offline eval harnesses (92.9% pass rate) and exact-Decimal ECSO economic regression gates in GitHub Actions CI that block cost/quality regressions before merge.",
    },
    {
      icon: Server,
      title: "Observable AI Backends",
      description:
        "Engineering reliable FastAPI + PostgreSQL lease queues, SQLAlchemy/Alembic schemas, OpenTelemetry/Jaeger/Prometheus/Langfuse tracing, Docker & Kubernetes deployments.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-black/60 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Background & Core Competencies</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Engineering deterministic, observable, and cost-aware multi-agent AI systems ready for production
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-gray-300 text-base sm:text-lg mb-5 leading-relaxed">
                I am a final-year <span className="text-cyan-400 font-semibold">B.Tech Computer Science and Engineering</span> student
                at <span className="text-cyan-400 font-semibold">BML Munjal University, Gurugram</span> (2023–2027, CGPA: 7.33),
                focused on <span className="text-blue-400 font-semibold">AI Agentic Systems, Multi-Agent Orchestration, and RAG & LLM Evaluation</span>.
                I am <span className="text-emerald-400 font-semibold">available for immediate joining</span> for AI Engineering internships and full-time roles.
              </p>
              <p className="text-gray-300 text-base sm:text-lg mb-5 leading-relaxed">
                My work spans the full production agent stack: orchestrating parallel specialists and cross-framework review boards across{" "}
                <span className="text-cyan-400 font-semibold">Google ADK, LangGraph, CrewAI, A2A, and Semantic Kernel</span>, exposing RBAC-scoped tools over{" "}
                <span className="text-blue-400 font-semibold">MCP (Model Context Protocol)</span>, and implementing{" "}
                <span className="text-purple-400 font-semibold">Hybrid RAG (ChromaDB + BM25 via RRF)</span> with strict citation verification.
              </p>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                I build agents like production software—enforcing <span className="text-cyan-400 font-semibold">PII redaction and prompt-injection defense</span>,
                gating pull requests with <span className="text-emerald-400 font-semibold">exact-Decimal ECSO economic regression checks</span>,
                and instrumenting every step with <span className="text-cyan-400 font-semibold">OpenTelemetry, Jaeger, Prometheus, and Langfuse</span>.
              </p>
            </motion.div>

            {/* Photo & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative"
            >
              {/* Profile Photo */}
              <div className="relative mb-8 max-w-md mx-auto">
                <div className="aspect-square rounded-2xl overflow-hidden border-2 border-cyan-500/40 shadow-2xl shadow-cyan-500/20 bg-gray-900">
                  <Image
                    src="/profile.jpeg"
                    alt="Nishchay Vashishtha - Agentic AI Engineer"
                    width={500}
                    height={500}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-5 py-2.5 rounded-xl shadow-lg border border-cyan-400/30">
                  <div className="text-base font-bold">Agentic AI Engineer</div>
                  <div className="text-[11px] text-cyan-200">Multi-Agent • RAG • LLMOps</div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3.5 max-w-md mx-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-cyan-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">3</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">Production AI Systems</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">SRE · OpsRelay · CostGuard</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-blue-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">92.9%</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">Eval Pass Rate</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">28-Case Offline Harness</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-purple-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-purple-400">100%</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">Guardrail Coverage</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">PII · Injection · Citations</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-emerald-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">15×</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">ECSO Spike Caught</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">CI PR Gate on Vertex AI</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="p-6 rounded-xl bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-800 hover:border-cyan-500/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-cyan-950/80 border border-cyan-800/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
