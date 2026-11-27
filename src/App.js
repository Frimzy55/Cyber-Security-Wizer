import Header from "./components/Header";
import Hero from "./components/Hero";
import CertificateGallery from "./components/CertificateGallery";

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <Hero />
      <CertificateGallery />
    </div>
  );
}

export default App;