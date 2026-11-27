
import { FileText, ExternalLink, Eye } from "lucide-react";

function CertificateCard({ certificate }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-green-500/50 transition group">

      <div className="flex items-center justify-between mb-5">
        <div className="bg-red-500/10 p-3 rounded-lg">
          <FileText className="text-red-400" size={28} />
        </div>


        <span className="text-xs text-slate-500">
          #{String(certificate.id).padStart(2, "0")}
        </span>
      </div>

      <h3 className="text-white font-semibold text-base mb-2">
        {certificate.name}
      </h3>

      <p className="text-slate-400 text-sm mb-5">
        Wizer CTF Completion Certificate
      </p>

      <a
        href={certificate.file}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-slate-800 hover:bg-green-500 hover:text-slate-950 text-white py-3 rounded-lg text-sm font-medium transition"
      >
        <Eye size={17} />
        View Certificate
        <ExternalLink size={15} />
      </a>




    </div>
  );
}

export default CertificateCard;
