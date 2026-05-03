"use client";

import Navbar from "@/components/Navbar";
import HeroScene from "@/components/HeroScene";
import RoastForm from "@/components/RoastForm";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden selection:bg-cyan-500/30">
      {/* The 3D Background */}
      <HeroScene />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content Area */}
      <div className="relative z-10 container mx-auto px-4">
        
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center pt-32 pb-20 min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-9xl font-extrabold tracking-tighter bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent leading-none">
              AI PERSONA <br /> ROAST
            </h1>
            
            <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              The only AI brave enough to tell you the truth. Get roasted, 
              get a reality check, and share your digital aura with the world.
            </p>
          </motion.div>

          {/* Scroll Down Hint */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 animate-bounce text-cyan-400/50"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </motion.div>
        </section>

        {/* Form Section */}
        <section id="roast-form" className="flex flex-col items-center justify-center pb-32">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold mb-10 text-white/80"
          >
            Enter your details if you dare...
          </motion.h2>
          
          <RoastForm />
        </section>

      </div>

      {/* Background Glow Effect */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>
    </main>
  );
}