"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ResultCard from "./ResultCard";

export default function RoastForm() {
  // 1. Setup "State" to hold user info
  const [formData, setFormData] = useState({ name: "", job: "", goal: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ roast: string; reality: string } | null>(null);

    const handleSubmit = async () => {
        if (!formData.name || !formData.job) return alert("Fill everything!");
        
        setLoading(true);
        setResult(null); // Clear old results

        try {
            const response = await fetch("/api/roast", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
            });

            const data = await response.json();
            
            if (data.roast) {
            setResult({
                roast: data.roast,
                reality: data.reality
            });
            }
        } catch (error) {
            console.error("Failed to get roast:", error);
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className="w-full max-w-lg flex flex-col items-center">
      <motion.div className="w-full bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Faiz Rasool" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500/50" 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Profession</label>
            <input 
              type="text" 
              value={formData.job}
              onChange={(e) => setFormData({...formData, job: e.target.value})}
              placeholder="AI Engineer" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500/50" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">What's your big goal?</label>
            <textarea 
              value={formData.goal}
              onChange={(e) => setFormData({...formData, goal: e.target.value})}
              placeholder="Build a software house..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 h-32" 
            />
          </div>

          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all disabled:opacity-50"
          >
            {loading ? "AI is judging you..." : "Generate Roast 🔥"}
          </button>
        </div>
      </motion.div>

      {/* 2. Show the result when ready */}
        <AnimatePresence>
            {result && (
                <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-16"
                >
                <ResultCard 
                    name={formData.name} 
                    roast={result.roast} 
                    reality={result.reality} 
                />
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
}