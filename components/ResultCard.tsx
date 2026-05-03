"use client";
import React, { useRef, useState, useEffect } from "react";
import { toPng } from "html-to-image";
import { Download, Share2 } from "lucide-react";

interface ResultProps {
  name: string;
  roast: string;
  reality: string;
}

export default function ResultCard({ name, roast, reality }: ResultProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [reportId, setReportId] = useState("");

  // Fix Hydration Mismatch: Generate ID only on the client
  useEffect(() => {
    setReportId(Math.random().toString(36).substring(7).toUpperCase());
  }, []);

  const downloadImage = async () => {
    if (cardRef.current === null) return;
    
    try {
      const dataUrl = await toPng(cardRef.current, { 
        cacheBust: true,
        backgroundColor: "#0a0a0a" 
      });
      const link = document.createElement("a");
      link.download = `${name.replace(/\s+/g, '-').toLowerCase()}-roast.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Oops, image capture failed!", err);
    }
  };

  const shareOnLinkedIn = () => {
    const shareUrl = window.location.href;
    const text = `AI just roasted me: "${roast.substring(0, 50)}..." Get your own reality check at Roast.ai!`;
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    
    window.open(linkedInUrl, '_blank', 'noreferrer');
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div 
        ref={cardRef}
        className="w-full max-w-md p-8 bg-gradient-to-br from-[#0f172a] to-[#1e1b4b] border-2 border-cyan-500/30 rounded-3xl shadow-[0_0_50px_-12px_rgba(34,211,238,0.3)]"
      >
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">Persona Audit</h2>
            <p className="text-cyan-400 text-[10px] font-mono mt-1 opacity-70">
              HASH: {reportId || "INITIALIZING..."}
            </p>
          </div>
          <div className="bg-red-500/20 border border-red-500/30 px-3 py-1 rounded-full text-[10px] font-bold text-red-400 uppercase tracking-widest">
            Level: Critical
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block mb-1">Subject</span>
            <p className="text-xl font-bold text-white uppercase tracking-tight">{name}</p>
          </div>

          <div>
            <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest block mb-1">The Burn 🔥</span>
            <p className="text-md italic text-gray-200 leading-relaxed font-medium">"{roast}"</p>
          </div>

          <div className="pt-4 border-t border-white/10">
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block mb-1">Reality Check</span>
            <p className="text-sm text-gray-400 leading-relaxed font-light">{reality}</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
          <p className="text-[10px] text-gray-500 font-bold tracking-widest">ROAST.AI // 2026</p>
          <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
        <button 
          onClick={downloadImage}
          className="flex items-center justify-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-cyan-400 transition-all active:scale-95 shadow-lg"
        >
          <Download size={18} /> Download Image
        </button>
        <button 
          onClick={shareOnLinkedIn}
          className="flex items-center justify-center gap-2 px-8 py-3 bg-white/5 text-white font-bold rounded-full hover:bg-white/10 transition-all border border-white/10 active:scale-95"
        >
          <Share2 size={18} /> Share Result
        </button>
      </div>
    </div>
  );
}