"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  ExternalLink, Github, Database, Layers, Workflow, 
  CheckCircle2, Zap, ShieldCheck, ArrowRight, Activity, Sparkles 
} from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Bharat Election ETL: Election and Census Data Warehouse",
      badge: "Target Match: Political Decision-Making Analytics",
      badgeColor: "bg-emerald-950/80 border-emerald-500/50 text-emerald-300",
      description: "An end-to-end ELT pipeline and layered PostgreSQL star schema harmonizing 17,464 candidate results across 542 constituencies (Lok Sabha 2019 & 2024) with Census demographic data. Orchestrated with 8 Apache Airflow DAG tasks in Docker Compose and a modular CLI runner.",
      tech: ["Python", "Pandas", "PostgreSQL", "Apache Airflow", "Docker Compose", "Metabase", "RapidFuzz", "Pytest", "GitHub Actions"],
      flow: ["Raw Ingestion (CSV)", "8 Airflow Tasks", "RapidFuzz Normalization", "Layered Star Schema", "9 Quality Gates", "Metabase BI"],
      highlights: [
        "Architected a dimensional star schema in PostgreSQL separating raw, staging, and analytics-ready fact/dimension tables.",
        "Built 8 Airflow tasks in Docker Compose with idempotent upsert statements—ensuring zero duplicate records on DAG retries.",
        "Engineered 9 automated data quality gates: primary key uniqueness, vote-total consistency, and single-winner per constituency assertions.",
        "Integrated RapidFuzz name matching to resolve inconsistent candidate names and party affiliations across states.",
        "SQL Query Optimization: Boosted analytical queries from 35.4 ms down to 1.2 ms (30x faster) using composite B-Tree indexes, window functions, and materialized views.",
        "Delivered interactive Metabase dashboards for margin analysis, party swings, and voter demographics, backed by 33 unit tests with 75%+ coverage in GitHub Actions CI."
      ],
      metrics: [
        { label: "Facts Modeled", value: "17,464", sub: "542 Constituencies" },
        { label: "Query Speedup", value: "35.4ms → 1.2ms", sub: "30x Latency Cut" },
        { label: "Orchestration", value: "8 Airflow Tasks", sub: "Dockerized DAG" },
        { label: "Test Coverage", value: "33 Tests (75%+)", sub: "Automated CI" }
      ],
      github: "https://github.com/NishchayVashishtha/BharatElectionIntelligence",
      demo: "https://nishchayvashishtha.github.io/BharatElectionIntelligence/",
      icon: Database,
      gradient: "from-blue-600 via-cyan-600 to-teal-500",
    },
    {
      title: "Survey Data Cleaning Pipeline: MongoDB & PostgreSQL",
      badge: "Survey & Polling Field Data Engineering",
      badgeColor: "bg-cyan-950/80 border-cyan-500/50 text-cyan-300",
      description: "A hybrid NoSQL-to-RDBMS pipeline ingesting 86,000+ raw survey responses into MongoDB staging, then applying fuzzy deduplication, multi-select array explosion, and strict row reconciliation into a normalized PostgreSQL star schema.",
      tech: ["Python", "Pandas", "NumPy", "MongoDB", "PostgreSQL", "RapidFuzz", "Docker Compose", "Bash", "Cron", "Pytest"],
      flow: ["86K Raw Records", "MongoDB Staging", "Fuzzy Matching (RapidFuzz)", "Audit Quarantine Table", "PostgreSQL Star Schema", "Bash/Cron"],
      highlights: [
        "Ingested 86,000+ raw survey records (public benchmarks + labelled synthetic anomalies) into MongoDB, providing schema-flexible landing.",
        "Deduplicated 3,000+ duplicate submissions and routed 3,300+ invalid rows with error codes into a dedicated forensic audit table.",
        "Normalized 136,000+ multi-select checkbox answers by exploding nested response arrays into a high-performance relational bridge table.",
        "Automated strict Row Reconciliation: verified on every batch that Raw Count = Clean Facts + Rejected Rows + Duplicates; scheduled via Bash & Cron.",
        "Query Tuning Champion: Achieved a 254x query speedup (163 ms to 0.64 ms) via B-Tree index engineering and 23x faster execution by replacing a correlated subquery on 80,000+ fact rows.",
        "Maintained 70%+ test coverage with Pytest and continuous integration via GitHub Actions."
      ],
      metrics: [
        { label: "Raw Records Ingested", value: "86,000+", sub: "Public + Synthetic" },
        { label: "Index Latency Drop", value: "254x Faster", sub: "163 ms → 0.64 ms" },
        { label: "Multi-Select Facts", value: "136,000+", sub: "Bridge Table" },
        { label: "Audit Quarantined", value: "3,300+ Rows", sub: "Reconciled 100%" }
      ],
      github: "https://github.com/NishchayVashishtha/MessySurveyData",
      demo: "https://nishchayvashishtha.github.io/MessySurveyData/",
      icon: Workflow,
      gradient: "from-cyan-600 via-teal-600 to-emerald-600",
    },
    {
      title: "BigQuery Retail Data Warehouse: Layered ELT",
      badge: "Cloud Kimball Dimensional Data Warehousing",
      badgeColor: "bg-indigo-950/80 border-indigo-500/50 text-indigo-300",
      description: "A production-grade cloud ELT warehouse designed following Kimball methodology on Google Cloud BigQuery using the ecommerce dataset. Features a 4-tier data architecture (Raw, Staging, Warehouse, Marts) with partition-pruned fact tables and automated CI validation.",
      tech: ["Google BigQuery", "SQL", "Python", "Docker", "GitHub Actions CI", "Kimball Star Schema", "Window Functions"],
      flow: ["Raw Layer", "Staging View", "QUALIFY Deduplication", "Partitioned Fact Tables", "Data Marts", "CI Quality Gates"],
      highlights: [
        "Architected a Kimball star schema across 4 distinct dataset layers: Raw Landing, Staging Transformations, Enterprise Warehouse, and Business Marts.",
        "Optimized query scanning cost and execution latency by configuring partition by date and clustering on user/category keys for fact tables.",
        "Implemented idempotent incremental MERGE upsert logic and window-based deduplication using `QUALIFY ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)` = 1.",
        "Designed 13 automated data quality checks covering not-null constraints, unique primary keys, valid date ranges, and foreign key referential integrity.",
        "Automated 26 test assertions inside GitHub Actions CI with Dockerized SQL validation runners before any production merge."
      ],
      metrics: [
        { label: "Architecture", value: "Kimball 4-Layer", sub: "Raw → Staging → DW → Marts" },
        { label: "Quality Checks", value: "13 Automated", sub: "Integrity & Uniqueness" },
        { label: "CI Test Suite", value: "26 Tests", sub: "GitHub Actions CI" },
        { label: "Upsert Guarantee", value: "Zero Duplicates", sub: "MERGE + QUALIFY" }
      ],
      github: "https://github.com/NishchayVashishtha/BigQueryDataWarehouse",
      demo: "https://nishchayvashishtha.github.io/BigQueryDataWarehouse/",
      icon: Layers,
      gradient: "from-indigo-600 via-blue-600 to-cyan-500",
    }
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
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Production-Grade Architecture</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Data Engineering</span> Projects
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto">
              Real-world ETL/ELT pipelines, Kimball star schema data warehouses, and high-performance SQL query optimizations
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
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold w-fit">
                      <span className={`px-2 py-0.5 rounded-full border ${project.badgeColor} font-mono text-[11px]`}>
                        {project.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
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
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold shadow-md shadow-cyan-500/20 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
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

                  {/* Pipeline Flow Steps */}
                  <div className="my-5 p-3 rounded-xl bg-black/40 border border-gray-800/80">
                    <div className="text-[11px] font-mono uppercase text-gray-400 mb-2 flex items-center gap-1.5">
                      <Activity size={13} className="text-cyan-400" />
                      <span>Pipeline Architecture:</span>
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
