export default function Resources() {
  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500 ease-out p-6 lg:p-10 w-full overflow-y-auto">
      <div className="border-b border-[#1A1A1A] pb-12 mb-12">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gray-500 mb-4">Library</p>
        <h1 className="text-[clamp(3rem,6vw,90px)] leading-[0.85] font-black tracking-tighter uppercase max-w-4xl">
          <span className="italic text-[#C44D32]">RESOURCES</span> HUB.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed pt-6 font-sans font-light">
          Access all examiner reports, past papers, mark schemes, and exemplar essays in one place.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="border border-[#1A1A1A] p-8 aspect-square flex flex-col justify-between hover:bg-[#F4F1EE] transition-colors cursor-pointer group">
           <div className="text-[40px] font-black border-b-[3px] border-[#1A1A1A] w-12 pb-2 group-hover:border-[#C44D32] transition-colors">01.</div>
           <div>
             <h3 className="font-serif text-2xl font-bold italic mb-2">Past Papers</h3>
             <p className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]">Official Directory</p>
           </div>
        </div>
        <div className="border border-[#1A1A1A] p-8 aspect-square flex flex-col justify-between hover:bg-[#F4F1EE] transition-colors cursor-pointer group">
           <div className="text-[40px] font-black border-b-[3px] border-[#1A1A1A] w-12 pb-2 group-hover:border-[#C44D32] transition-colors">02.</div>
           <div>
             <h3 className="font-serif text-2xl font-bold italic mb-2">Mark Schemes</h3>
             <p className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]">Grading Criteria</p>
           </div>
        </div>
        <div className="border border-[#1A1A1A] p-8 aspect-square flex flex-col justify-between hover:bg-[#F4F1EE] transition-colors cursor-pointer group">
           <div className="text-[40px] font-black border-b-[3px] border-[#1A1A1A] w-12 pb-2 group-hover:border-[#C44D32] transition-colors">03.</div>
           <div>
             <h3 className="font-serif text-2xl font-bold italic mb-2">Examiner Reports</h3>
             <p className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]">Official Feedback</p>
           </div>
        </div>
      </div>
    </div>
  );
}
