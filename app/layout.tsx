import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nishchay Vashishtha | Agentic AI Engineer — Multi-Agent Orchestration, RAG & LLM Evaluation",
  description:
    "Final-year B.Tech CSE student building production-grade Agentic AI systems, multi-agent orchestration (Google ADK, LangGraph, CrewAI, MCP, A2A), Hybrid RAG & guardrails, and observable AI backends (FastAPI, PostgreSQL, OpenTelemetry, Langfuse). Available for immediate joining.",
  keywords: [
    "Nishchay Vashishtha",
    "Agentic AI Engineer",
    "AI Engineer",
    "Multi-Agent Orchestration",
    "Google ADK",
    "LangGraph",
    "CrewAI",
    "MCP",
    "Model Context Protocol",
    "A2A Protocol",
    "Hybrid RAG",
    "LLM Evaluation",
    "ChromaDB",
    "FastAPI",
    "PostgreSQL",
    "OpenTelemetry",
    "Langfuse",
    "Docker",
    "Kubernetes",
    "Python",
    "BMU",
  ],
  authors: [{ name: "Nishchay Vashishtha", url: "https://nishchayvashishtha.netlify.app" }],
  openGraph: {
    title: "Nishchay Vashishtha | Agentic AI Engineer",
    description:
      "Building production multi-agent systems, Hybrid RAG with guardrails, and pre-deployment LLM economic regression gates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
