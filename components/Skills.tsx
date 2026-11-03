"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  SiPython, SiPandas, SiNumpy, SiPostgresql, SiMongodb,
  SiGooglebigquery, SiApacheairflow, SiDocker, SiLinux,
  SiGit, SiGithubactions, SiGnubash, SiMetabase
} from "react-icons/si";
import { 
  Database, Layers, Workflow, CheckCircle2, ShieldCheck, 
  BarChart3, LineChart, Zap, Code2, Table, Clock, Cpu 
} from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Data Engineering & Pipelines",
      icon: Workflow,
      skills: [
        { name: "Apache Airflow", icon: SiApacheairflow, color: "#017CEE" },
        { name: "ETL / ELT Pipelines", icon: Workflow, color: "#06B6D4" },
        { name: "Star Schema (Kimball)", icon: Layers, color: "#3B82F6" },
        { name: "Data Quality Checks", icon: CheckCircle2, color: "#10B981" },
        { name: "Row Reconciliation", icon: ShieldCheck, color: "#8B5CF6" },
        { name: "Pandas", icon: SiPandas, color: "#150458" },
        { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
        { name: "Data Cleaning", icon: Database, color: "#EC4899" },
      ],
    },
    {
      title: "Databases & Cloud Warehousing",
      icon: Database,
      skills: [
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "Google BigQuery", icon: SiGooglebigquery, color: "#4285F4" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "Window Functions", icon: Table, color: "#06B6D4" },
        { name: "CTEs & Subqueries", icon: Code2, color: "#F59E0B" },
        { name: "B-Tree Indexing", icon: Zap, color: "#EAB308" },
        { name: "Partition & Cluster", icon: Layers, color: "#3B82F6" },
        { name: "EXPLAIN Tuning", icon: Cpu, color: "#10B981" },
      ],
    },
    {
      title: "Languages & Querying",
      icon: Code2,
      skills: [
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "SQL (Postgres & BQ)", icon: Database, color: "#00BCF2" },
        { name: "Shell / Bash", icon: SiGnubash, color: "#4EAA25" },
        { name: "RapidFuzz Matching", icon: Zap, color: "#F97316" },
        { name: "JSON & Parquet", icon: Layers, color: "#F59E0B" },
        { name: "Data Validation", icon: CheckCircle2, color: "#10B981" },
      ],
    },
    {
      title: "DevOps, CI/CD & BI Analytics",
      icon: BarChart3,
      skills: [
        { name: "Docker & Compose", icon: SiDocker, color: "#2496ED" },
        { name: "Linux", icon: SiLinux, color: "#FCC624" },
        { name: "Git & GitHub", icon: SiGit, color: "#F05032" },
        { name: "GitHub Actions (CI)", icon: SiGithubactions, color: "#2088FF" },
        { name: "Pytest (Unit Tests)", icon: CheckCircle2, color: "#0A9EDC" },
        { name: "Cron Scheduling", icon: Clock, color: "#A855F7" },
        { name: "Metabase BI", icon: SiMetabase, color: "#509EE3" },
        { name: "Power BI (DAX)", icon: BarChart3, color: "#F2C811" },
        { name: "Tableau", icon: LineChart, color: "#E97627" },
      ],
    },
  ];

  const concepts = [
    "Idempotent Upserts (Zero Duplicate Re-runs)",
    "Kimball Star Schema (Raw → Staging → Warehouse → Marts)",
    "Automated Data Quality Assertions",
    "Row Reconciliation (Raw = Clean + Rejected + Duplicates)",
    "Fuzzy Entity Matching (RapidFuzz)",
    "BigQuery Partitioning & Clustering",
    "B-Tree Indexing & 254x Query Acceleration",
    "Airflow DAGs in Docker Compose",
    "Audit & Quarantine Rejection Tables",
    "Window Functions (ROW_NUMBER, DENSE_RANK, QUALIFY)",
    "Materialized Views & Incremental MERGE",
    "Pytest Suites with GitHub Actions CI",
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
              Data Engineering <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Stack</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Core competencies across pipeline orchestration, dimensional modeling, cloud warehousing, and SQL performance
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
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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

          {/* Data Engineering Concepts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/60 border border-gray-800 text-center"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Data Engineering Methodologies & Architectural Patterns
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
