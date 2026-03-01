import { Uploader } from "@/components/Uploader";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 md:p-12 bg-black overflow-hidden relative selection:bg-blue-500/30">
      <div className="absolute top-0 w-full h-[800px] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),rgba(255,255,255,0))] mix-blend-screen pointer-events-none" />
      
      <div className="z-10 w-full max-w-3xl flex flex-col items-center gap-14 text-center mt-[-5vh]">
        <div className="space-y-6 flex flex-col items-center">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 shadow-xl shadow-blue-500/5">
            <span className="relative flex h-2.5 w-2.5 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Vercel Blob Powered
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-600 pb-2">
            Share Media Instantly
          </h1>
          <p className="text-base md:text-lg text-white/40 max-w-lg mx-auto leading-relaxed font-medium">
            Securely upload your images and videos to get a permanent, shareable URL in seconds.
          </p>
        </div>

        <div className="w-full">
          <Uploader />
        </div>

        <div className="mt-8 flex items-center justify-center gap-5 text-sm md:text-base text-white/20 font-medium">
          <span className="hover:text-white/40 transition-colors">Safe & Secure</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/10"></span>
          <span className="hover:text-white/40 transition-colors">Lightning Fast</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/10"></span>
          <span className="hover:text-white/40 transition-colors">Vercel Ready</span>
        </div>
      </div>
    </main>
  );
}
