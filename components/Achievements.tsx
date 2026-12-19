"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Trophy, Sparkles, Database } from "lucide-react";
import { SiGithub } from "react-icons/si";

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      title: "Prompt Engineering Specialization",
      issuer: "Vanderbilt University (Coursera)",
      icon: Sparkles,
      description:
        "Structured LLM prompting patterns, chain-of-thought reasoning, tool-augmented prompting, and reliable agentic workflow design.",
      skills: ["Prompt Engineering", "LLM Workflows", "Agentic Patterns", "Structured Outputs"],
    },
    {
      title: "Database Design & SQL in PostgreSQL",
      issuer: "University of Michigan",
      icon: Database,
      description:
        "Relational schema modeling, transactional data integrity, validation constraints, indexing, and analytical PostgreSQL querying.",
      skills: ["PostgreSQL", "Relational Modeling", "SQL", "Data Validation"],
    },
  ];

  const honors = [
    {
      icon: Trophy,
      title: "Winner — DTU Hackathon",
      organization: "Delhi Technological University (DTU)",
      description:
        "Built and pitched a working data-driven prototype among competing university teams, winning top honors for technical execution and system design.",
      color: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-black/60 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Credentials & Recognition</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              Certifications & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Achievements</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              University specializations in prompt engineering and PostgreSQL systems alongside hackathon recognition
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-800/60 flex items-center justify-center">
                      <cert.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <span className="text-xs text-blue-400 font-medium block">{cert.issuer}</span>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-black/60 text-gray-300 text-[11px] font-mono border border-gray-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Hackathon Honor */}
          <div className="max-w-4xl mx-auto mb-12">
            {honors.map((honor, index) => (
              <motion.div
                key={honor.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-800 hover:border-cyan-500/40 transition-all flex items-start gap-4"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${honor.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <honor.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">{honor.title}</h4>
                  <div className="text-xs text-cyan-400 font-mono mb-2">{honor.organization}</div>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{honor.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Open Source Engineering Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/60 border border-gray-800 max-w-4xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <SiGithub className="w-7 h-7 text-white" />
              <h3 className="text-xl font-bold">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Open-Source Agentic AI Engineering
                </span>
              </h3>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Explore architecture docs, MCP servers, evaluation harnesses, and observability pipelines across SRE-triad-agent, OpsRelay, and CostGuard.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <img
                src="https://github-readme-stats.vercel.app/api?username=NishchayVashishtha&show_icons=true&theme=radical&hide_border=true&bg_color=0d1117&title_color=06b6d4&icon_color=06b6d4&text_color=c9d1d9"
                alt="GitHub Stats"
                className="rounded-xl w-full max-w-md border border-gray-800/80 shadow-md"
              />
              <img
                src="https://github-readme-streak-stats.herokuapp.com/?user=NishchayVashishtha&theme=radical&hide_border=true&background=0d1117&ring=06b6d4&fire=06b6d4&currStreakLabel=06b6d4"
                alt="GitHub Streak"
                className="rounded-xl w-full max-w-md border border-gray-800/80 shadow-md"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
