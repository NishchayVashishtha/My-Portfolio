"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-gray-400 flex items-center justify-center gap-2">
            Designed &amp; Built with
            <Heart className="w-4 h-4 text-cyan-400 fill-cyan-400 animate-pulse" />
            by
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-semibold">
              Nishchay Vashishtha
            </span>
          </p>
          <p className="text-gray-500 text-xs font-mono mt-1">
            AI Agentic Systems • Multi-Agent Orchestration • Hybrid RAG &amp; LLM Evaluation • Observable AI Backends
          </p>
          <p className="text-gray-600 text-xs mt-2">
            © {new Date().getFullYear()} Nishchay Vashishtha. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
