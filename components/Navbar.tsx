"use client";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <Flame className="text-cyan-400" />
        <span className="font-bold text-xl tracking-tight">ROAST.AI</span>
      </div>
      
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
        <a href="#" className="hover:text-white transition-colors">How it works</a>
        <a href="#" className="hover:text-white transition-colors">Wall of Shame</a>
      </div>

      <button className="text-xs font-bold uppercase tracking-widest border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all">
        Connect
      </button>
    </motion.nav>
  );
}