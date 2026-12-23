"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Bot, ArrowDown, Workflow, FileText } from "lucide-react";

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/NishchayVashishtha", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/nishchayvashishtha/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:nishchayvashishtha0505@gmail.com", label: "Email" },
  ];

  const quickStats = [
    { value: "100%", label: "Offline Eval Pass Rate", sub: "28/28 Cases • PII & Injection" },
    { value: "15×", label: "ECSO Regression Caught", sub: "CostGuard Vertex AI CI Gate" },
    { value: "33+", label: "MCP Tool Handlers", sub: "OpsRelay & CostGuard Servers" },
    { value: "Immediate", label: "Available to Join", sub: "Full-Time / 6-Mo Internship" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-16">
      {/* Animated Gradient Grids & Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[32rem] h-[32rem] bg-cyan-500/10 rounded-full blur-3xl -top-32 -left-32 animate-float"></div>
        <div className="absolute w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-3xl -bottom-32 -right-32 animate-float" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute w-[24rem] h-[24rem] bg-indigo-500/10 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float" style={{ animationDelay: "3s" }}></div>

        {/* Subtle Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-mono mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Available for Immediate Joining • Agentic AI & LLM Engineering Roles</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4"
          >
            <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
              Nishchay Vashishtha
            </span>
          </motion.h1>

          {/* Role Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl text-gray-300 font-semibold mb-6 flex items-center justify-center gap-3 flex-wrap"
          >
            <span className="flex items-center gap-2 text-cyan-400">
              <Bot className="w-6 h-6 sm:w-8 sm:h-8" />
              AI Agentic Systems Engineer
            </span>
            <span className="text-gray-600 hidden sm:inline">•</span>
            <span className="text-gray-400 text-lg sm:text-xl font-normal">
              Multi-Agent Orchestration & RAG / LLM Evaluation
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            Final-year B.Tech CSE student (BML Munjal University) architecting production-grade{" "}
            <span className="text-cyan-400 font-semibold">multi-agent systems</span> with{" "}
            <span className="text-blue-400 font-semibold">Google ADK, LangGraph, CrewAI, A2A & MCP</span>,{" "}
            <span className="text-purple-400 font-semibold">Hybrid RAG (ChromaDB + BM25 RRF) & guardrails</span>, and
            observable AI backends powered by{" "}
            <span className="text-emerald-400 font-semibold">FastAPI, PostgreSQL, OpenTelemetry, Langfuse & CI PR gates</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 justify-center mb-10"
          >
            <motion.a
              href="#projects"
              className="px-7 py-3.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-xl font-medium shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-2.5"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Workflow size={19} />
              <span>Explore Agentic AI Systems</span>
            </motion.a>
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-gray-900/80 hover:bg-gray-800 border border-cyan-500/40 text-cyan-300 hover:text-white rounded-xl font-medium transition-all flex items-center gap-2"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <FileText size={19} />
              <span>View Resume</span>
            </motion.a>
            <motion.a
              href="#contact"
              className="px-7 py-3.5 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white rounded-xl font-medium transition-colors"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>Get In Touch</span>
            </motion.a>
          </motion.div>

          {/* Quick Metrics Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-10 text-left"
          >
            {quickStats.map((stat, i) => (
              <div
                key={i}
                className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-800 hover:border-cyan-500/40 transition-all shadow-sm"
              >
                <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-gray-200 mt-1">{stat.label}</div>
                <div className="text-[11px] text-gray-400 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex gap-5 justify-center mb-10"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-900/80 border border-gray-800 hover:border-cyan-400 text-gray-400 hover:text-cyan-400 transition-all shadow-sm"
                whileHover={{ y: -4, scale: 1.1 }}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll Down Cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex justify-center"
          >
            <motion.a
              href="#about"
              className="text-gray-500 hover:text-cyan-400 transition-colors"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              aria-label="Scroll to about section"
            >
              <ArrowDown size={28} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
