"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Database, Layers, Workflow, CheckCircle2, Cpu, Zap, BarChart2 } from "lucide-react";
import Image from "next/image";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Workflow,
      title: "ETL/ELT & Orchestration",
      description: "Building production DAGs with Apache Airflow & Docker Compose, idempotent upsert loads, and automated CLI runners.",
    },
    {
      icon: Database,
      title: "Kimball Data Warehousing",
      description: "Designing star schemas with facts, dimensions, and bridge tables across PostgreSQL & partitioned Google BigQuery marts.",
    },
    {
      icon: CheckCircle2,
      title: "Data Quality & Reconciliation",
      description: "Automated validation gates (Raw = Clean + Rejected + Duplicates), fuzzy matching via RapidFuzz, and forensic audit tables.",
    },
    {
      icon: Zap,
      title: "SQL & Query Optimization",
      description: "Deep query tuning (up to 254x faster) with B-Tree indexes, EXPLAIN ANALYZE, window functions, CTEs, and materialized views.",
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
              Engineering reliable, high-throughput data pipelines and dimensional warehouses for actionable analytics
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
                I am a final-year <span className="text-cyan-400 font-semibold">B.Tech Computer Science Engineering</span> student 
                at <span className="text-cyan-400 font-semibold">BML Munjal University, Gurgaon</span> (CGPA: 7.33, no active backlogs), 
                passionate about <span className="text-blue-400 font-semibold">Data Engineering, ETL/ELT pipelines, and Cloud Warehousing</span>. 
                I am <span className="text-emerald-400 font-semibold">available for immediate joining</span> for Data Engineering internship & full-time roles.
              </p>
              <p className="text-gray-300 text-base sm:text-lg mb-5 leading-relaxed">
                My hands-on experience covers the complete data lifecycle: ingesting messy, heterogeneous data into 
                <span className="text-cyan-400 font-semibold"> MongoDB staging</span>, orchestrating multi-step transformation DAGs in 
                <span className="text-blue-400 font-semibold"> Apache Airflow & Docker Compose</span>, and loading sanitized records into 
                <span className="text-purple-400 font-semibold"> PostgreSQL and Google BigQuery star schemas</span>.
              </p>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                I take quality seriously: enforcing strict <span className="text-cyan-400 font-semibold">row reconciliation audits</span>, 
                fuzzy-matching entity names with <span className="text-cyan-400 font-semibold">RapidFuzz</span>, and writing comprehensive test suites. 
                With <span className="text-cyan-400 font-semibold">150+ DSA & SQL problems solved</span> on LeetCode, I specialize in SQL performance engineering—reducing 
                query execution times by up to <span className="text-emerald-400 font-semibold">254x</span> via intelligent indexing and subquery refactoring.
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
                    alt="Nishchay Vashishtha - Data Engineer"
                    width={500}
                    height={500}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-5 py-2.5 rounded-xl shadow-lg border border-cyan-400/30">
                  <div className="text-base font-bold">Data Engineer</div>
                  <div className="text-[11px] text-cyan-200">ETL • DW • SQL Tuning</div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3.5 max-w-md mx-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-cyan-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">86,000+</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">Records Ingested</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">MongoDB & Postgres</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-blue-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">254x</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">Query Speedup</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">Index & Plan Tuning</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-purple-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-purple-400">17,464</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">Election Facts Modeled</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">Airflow Orchestrated</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800/90 border border-emerald-500/30 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">150+</div>
                  <div className="text-gray-300 text-xs sm:text-sm font-medium">LeetCode & SQL</div>
                  <div className="text-gray-500 text-[11px] mt-0.5">DSA & Window Functions</div>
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
