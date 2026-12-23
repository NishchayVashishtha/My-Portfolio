import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LiveRedirect from "@/components/LiveRedirect";

interface LiveProject {
  slug: string;
  name: string;
  title: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
}

const LIVE_PROJECTS: Record<string, LiveProject> = {
  "sre-triad-agent": {
    slug: "sre-triad-agent",
    name: "SRE-triad-agent",
    title: "SRE-triad-agent — Live Multi-Agent Incident Triage Demo",
    description:
      "Autonomous multi-agent SRE triage workflow (Google ADK, CrewAI A2A, MCP, HITL auto-rollback, Langfuse). Live interactive app.",
    liveUrl: "https://sre-triage.35-200-255-32.sslip.io",
    githubUrl: "https://github.com/NishchayVashishtha/SRE-triad-agent",
  },
  opsrelay: {
    slug: "opsrelay",
    name: "OpsRelay",
    title: "OpsRelay — Live Enterprise Multi-Agent Copilot Demo",
    description:
      "7-node LangGraph enterprise IT/HR copilot with Hybrid RAG (ChromaDB + BM25 RRF), 23 RBAC MCP tools, and 100% (28/28) eval pass rate.",
    liveUrl: "https://opsrelay-demo.onrender.com",
    githubUrl: "https://github.com/NishchayVashishtha/opsrelay",
  },
  costguard: {
    slug: "costguard",
    name: "Cost Guard",
    title: "Cost Guard — Live LLM Economic Regression Gate Demo",
    description:
      "Pre-deployment LLM FinOps gate with ECSO Decimal verdicts, Postgres lease queue, 10-tool MCP server, and OpenTelemetry/Jaeger tracing.",
    liveUrl: "https://costguard-demo.onrender.com",
    githubUrl: "https://github.com/NishchayVashishtha/CostGuard",
  },
};

export function generateStaticParams() {
  return Object.keys(LIVE_PROJECTS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = LIVE_PROJECTS[slug];
  if (!project) return {};

  const canonicalUrl = `https://nishchayvashishtha.netlify.app/live/${project.slug}`;
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "website",
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
    },
  };
}

export default async function LiveDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = LIVE_PROJECTS[slug];
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <meta httpEquiv="refresh" content={`0;url=${project.liveUrl}`} />
      <LiveRedirect url={project.liveUrl} />
      <div className="max-w-lg w-full rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl text-center space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Launching Live Demo
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {project.name}
        </h1>
        <p className="text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>
        <p className="text-xs text-slate-400">
          Redirecting automatically to the live deployment. Free-tier hosts may
          take a few seconds to wake up.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href={project.liveUrl}
            className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition"
          >
            Open Live App Now
          </a>
          <a
            href={project.githubUrl}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-medium text-slate-100 hover:bg-slate-700 transition"
          >
            View GitHub Repository
          </a>
        </div>
        <div className="pt-2">
          <a
            href="https://nishchayvashishtha.netlify.app/"
            className="text-xs text-slate-400 hover:text-slate-200 underline underline-offset-4"
          >
            Back to Nishchay Vashishtha Portfolio
          </a>
        </div>
      </div>
    </main>
  );
}
