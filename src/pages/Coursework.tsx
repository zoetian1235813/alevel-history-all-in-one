export default function Coursework() {
  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500 ease-out p-6 lg:p-10 w-full overflow-y-auto">
      <div className="border-b border-[#1A1A1A] pb-12 mb-12">
         <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gray-500 mb-4">Independent Enquiry</p>
        <h1 className="text-[clamp(3rem,6vw,90px)] leading-[0.85] font-black tracking-tighter uppercase max-w-4xl">
          PAPER 04: <br/> <span className="italic text-[#C44D32]">COURSEWORK</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed pt-6 font-sans font-light">
          Your independent historical enquiry (3000-4000 words). Track your progress, manage sources, and draft sections here.
        </p>
      </div>
      <div className="flex-1 flex border border-[#1A1A1A] bg-[#F4F1EE] min-h-[400px] items-center justify-center p-10">
         <div className="text-center space-y-4">
           <div className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] border border-[#1A1A1A] inline-block px-4 py-2 bg-[#FDFCFB]">Module Content Placeholder</div>
           <p className="font-serif italic text-gray-500 text-sm max-w-md mx-auto">Coursework progress tracking, document upload, and bibliography management tools will render here.</p>
         </div>
      </div>
    </div>
  );
}
