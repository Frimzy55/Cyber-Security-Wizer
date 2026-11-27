
import { ShieldCheck, Award } from "lucide-react";

function Header() {
  return (
    <header className="w-full bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Portfolio Branding */}
        <div className="flex items-center gap-3">
          <div className="bg-green-500/10 p-2 rounded-lg">
            <ShieldCheck className="text-green-400" size={28} />
          </div>

          <div>
            <h1 className="text-white font-bold text-xl tracking-wide">
              WIZER CTF
            </h1>
            <p className="text-slate-400 text-xs tracking-widest">
              CERTIFICATE PORTFOLIO
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden sm:flex items-center gap-6">
          <a
            href="#home"
            className="text-slate-300 hover:text-green-400 transition"
          >
            Home
          </a>

          <a
            href="#certificates"
            className="text-slate-300 hover:text-green-400 transition"
          >
            Certificates
          </a>
        </nav>

        {/* Achievement Badge */}
        <div className="hidden md:flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full">
          <Award size={17} className="text-green-400" />

          <span className="text-green-400 text-sm font-semibold">
            72/72 Completed
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;
