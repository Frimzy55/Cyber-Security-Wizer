
import { useState } from "react";
import { Search, FileBadge } from "lucide-react";
import CertificateCard from "./CertificateCard";

const certificates = Array.from({ length: 72 }, (_, index) => {
  const number = index + 1;

  return {
    id: number,
    name: `CTF Challenge ${number}`,
    file: `${process.env.PUBLIC_URL}/certificates/${String(number).padStart(2, "0")}.pdf`,
  };
});

function CertificateGallery() {
  const [search, setSearch] = useState("");

  const filteredCertificates = certificates.filter((certificate) =>
    certificate.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section
      id="certificates"
      className="bg-slate-950 px-6 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <FileBadge className="text-green-400" size={24} />

            <span className="text-green-400 uppercase tracking-widest text-sm font-semibold">
              Certificate Collection
            </span>
          </div>

          <h2 className="text-white text-3xl md:text-4xl font-bold mb-3">
            My CTF Certificates
          </h2>

          <p className="text-slate-400">
            Browse all 72 certificates earned through completing
            Wizer CTF challenges.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-md mb-10">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            size={20}
          />

          <input
            type="text"
            placeholder="Search certificates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 pl-12 pr-4 text-white outline-none focus:border-green-500"
          />
        </div>

        {/* Certificate Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-slate-400 text-sm">
            Showing {filteredCertificates.length} of 72 certificates
          </p>
        </div>

        {/* Certificate Grid */}
        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCertificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-500">
            No certificates found.
          </div>
        )}

      </div>
    </section>
  );
}

export default CertificateGallery;
