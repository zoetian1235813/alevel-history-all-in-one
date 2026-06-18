import React from "react";
import { Player } from "@remotion/player";
import { PromoVideoSequence } from "../components/PromoVideoSequence";
import { Link } from "react-router-dom";
import { Play, ArrowLeft } from "lucide-react";

export default function PromoVideo() {
  return (
    <div className="flex-1 flex flex-col h-full bg-[#fdfcfb] animate-in fade-in duration-500 ease-out overflow-y-auto w-full">
      <div className="p-8 border-b-2 border-[#1A1A1A] flex justify-between items-center bg-white">
         <div>
            <h1 className="font-serif italic text-4xl font-bold text-[#1A1A1A] mb-2">
            Promo Video <span className="text-[#C44D32] ml-2 text-2xl">One-Shot Prototype</span>
            </h1>
            <p className="font-sans text-gray-500 text-sm tracking-widest uppercase mb-0 font-bold">
            React Remotion / Cap Cursor / Magnetic Gravity
            </p>
         </div>
         <Link 
            to="/" 
            className="flex items-center gap-2 text-[#1A1A1A] font-sans text-xs font-bold uppercase tracking-widest hover:text-[#007fa3] transition-colors"
         >
            <ArrowLeft className="w-4 h-4" /> Back to Home
         </Link>
      </div>

      <div className="flex-1 p-8 flex flex-col items-center justify-center relative">
        <div className="w-full max-w-5xl rounded-xl shadow-[20px_20px_0_0_#1A1A1A] overflow-hidden border-4 border-[#1A1A1A] bg-white relative z-10">
          <Player
            component={PromoVideoSequence}
            durationInFrames={1800} // ~60 seconds at 30 fps
            compositionWidth={1920}
            compositionHeight={1080}
            fps={30}
            controls
            autoPlay
            loop
            style={{
              width: "100%",
              height: "auto",
              aspectRatio: "16/9",
            }}
          />
        </div>
        
        <div className="mt-16 text-center max-w-2xl px-4 z-10">
           <h3 className="text-[#1A1A1A] font-serif text-2xl font-bold mb-4"> Cinematic Prototype </h3>
           <p className="text-gray-600 font-sans text-sm leading-relaxed border-l-4 border-[#007fa3] pl-4 text-left">
              This is a proof-of-concept for the "One-Shot" camera pan and "Magnetic Cap Cursor" you requested. 
              It demonstrates how we can manipulate a massive 3000x2000px DOM canvas in React Remotion,
              highlight specific elements with a dark overlay, and simulate sticky cursor inertia. 
              <br/><br/>
              Check the detailed storyboard in the chat response for the full content flow!
           </p>
        </div>
      </div>
    </div>
  );
}
