"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, CheckCircle2, ExternalLink, ShieldCheck, Trophy, Sparkles, TrendingUp, Code2 } from "lucide-react";
import { SiLeetcode, SiGithub } from "react-icons/si";

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google (Coursera)",
      date: "Oct 2026",
      verifyUrl: "https://coursera.org/verify/professional-cert/YES4F74L0Y70",
      credentialId: "YES4F74L0Y70",
      description: "Rigorous training in end-to-end data processing, SQL querying, data cleaning, automated pipelines, and analytical problem-solving.",
      skills: ["SQL", "Data Cleaning", "Data Pipelines", "Spreadsheets", "Data Ethics"],
      badgeColor: "from-blue-600 to-cyan-500",
    },
    {
      title: "Microsoft Power BI Data Analyst Professional Certificate",
      issuer: "Microsoft (Coursera)",
      date: "Oct 2026",
      verifyUrl: "https://coursera.org/verify/professional-cert/L1IYR1IWHHJ8",
      credentialId: "L1IYR1IWHHJ8",
      description: "Mastery of enterprise data modeling, complex DAX formulas, Power Query ETL transformations, and scalable KPI reporting.",
      skills: ["Power BI", "DAX", "Data Modeling", "Power Query", "BI Dashboards"],
      badgeColor: "from-amber-500 to-yellow-500",
    },
  ];

  const honors = [
    {
      icon: Trophy,
      title: "3rd Place, DTU CryptoForge Hackathon",
      organization: "Delhi Technological University (DTU)",
      description: "Developed a decentralized, tamper-proof credential verification prototype with cryptographic verification protocols.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Code2,
      title: "150+ DSA & SQL Problems Solved",
      organization: "LeetCode & Problem-Solving",
      description: "Solid algorithmic and query foundations in Python and SQL—specializing in complex joins, subqueries, and window functions.",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  const codingStats = [
    {
      platform: "LeetCode",
      icon: SiLeetcode,
      stats: "150+ Problems Solved",
      link: "https://leetcode.com/u/NishchayVashishtha/",
      color: "#FFA116",
      description: "SQL Window Functions • Algorithmic Problem Solving",
    },
    {
      platform: "GitHub",
      icon: SiGithub,
      stats: "Active Open-Source Repos",
      link: "https://github.com/NishchayVashishtha",
      color: "#ffffff",
      description: "ETL Pipelines • Airflow DAGs • BigQuery Warehousing",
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
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Credentials & Verification</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              Certifications & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Achievements</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Industry-recognized credentials from Google and Microsoft, alongside hackathon and competitive programming milestones
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-300 text-xs font-mono">
                      {cert.date}
                    </span>
                    <span className="text-[11px] text-gray-500 font-mono">ID: {cert.credentialId}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="text-xs text-blue-400 font-medium mb-3">{cert.issuer}</div>
                  
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="px-2 py-0.5 rounded-md bg-black/60 text-gray-300 text-[11px] font-mono border border-gray-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 hover:from-cyan-950 hover:to-blue-950 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ShieldCheck size={16} />
                  <span>Verify Credential</span>
                  <ExternalLink size={13} className="ml-0.5 opacity-70" />
                </motion.a>
              </motion.div>
            ))}
          </div>

          {/* Honors & Hackathon */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {honors.map((honor, index) => (
              <motion.div
                key={honor.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.15 }}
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

          {/* Coding Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Active Engineering & Problem-Solving Profiles
              </span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
              {codingStats.map((platform, index) => (
                <motion.a
                  key={platform.platform}
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/80 border border-gray-800 hover:border-cyan-500/50 transition-all group"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <platform.icon 
                      className="w-10 h-10 group-hover:scale-110 transition-transform" 
                      style={{ color: platform.color }}
                    />
                    <div>
                      <h4 className="text-lg font-bold text-white">{platform.platform}</h4>
                      <p className="text-xs text-gray-400 font-mono">{platform.description}</p>
                    </div>
                  </div>
                  <p className="text-cyan-300 text-base font-semibold">{platform.stats}</p>
                  <div className="mt-4 text-xs font-semibold text-gray-400 group-hover:text-cyan-400 flex items-center gap-1.5 transition-colors">
                    <span>View Profile</span>
                    <span>→</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* GitHub Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/60 border border-gray-800 max-w-4xl mx-auto text-center"
          >
            <h3 className="text-xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Open Source Pipeline Contributions
              </span>
            </h3>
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
