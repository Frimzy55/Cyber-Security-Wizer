
import { ShieldCheck, Trophy, FileBadge } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        <div className="flex justify-center mb-6">
          <div className="p-5 bg-green-500/10 rounded-2xl border border-green-500/20">
            <ShieldCheck size={45} className="text-green-400" />
          </div>
        </div>

        <p className="text-green-400 uppercase tracking-[0.3em] text-sm font-semibold mb-5">
          Cybersecurity Achievement
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Wizer CTF
          <span className="block text-green-400 mt-3">
            Certificate Portfolio
          </span>
        </h1>

        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
          A collection of my completed Capture The Flag challenges
          and their individual completion certificates from the
          Wizer cybersecurity learning platform.
        </p>

        {/* Achievement Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <Trophy className="text-green-400 mx-auto mb-3" size={28} />
            <h2 className="text-4xl font-bold">72/72</h2>
            <p className="text-slate-400 mt-2 text-sm">
              Challenges Completed
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <FileBadge className="text-green-400 mx-auto mb-3" size={28} />
            <h2 className="text-4xl font-bold">72</h2>
            <p className="text-slate-400 mt-2 text-sm">
              Certificates Earned
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <ShieldCheck className="text-green-400 mx-auto mb-3" size={28} />
            <h2 className="text-4xl font-bold">100%</h2>
            <p className="text-slate-400 mt-2 text-sm">
              Completion Rate
            </p>
          </div>

        </div>

        {/* View Certificates */}
        <a
          href="#certificates"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-slate-950 font-semibold px-8 py-4 rounded-lg transition"
        >
          Explore Certificates
          <span>→</span>
        </a>

      </div>
    </section>
  );
}

export default Hero;
