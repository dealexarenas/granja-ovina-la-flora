import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AdminSection from './components/AdminSection';
import CatalogSection from './components/CatalogSection';
import LodgingSection from './components/LodgingSection';
import BiodiversitySection from './components/BiodiversitySection';
import FieldSchoolSection from './components/FieldSchoolSection';
import Footer from './components/Footer';
import { buildWhatsAppUrl } from './utils/whatsapp';

export default function App() {
  const whatsappFlotante = buildWhatsAppUrl(
    'Hola Granja Ovina La Flora, tengo una consulta sobre productos, animales o hospedaje.'
  );

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1F2937]">
      <Navbar />

      <main>
        <HeroSection />
        <AdminSection />
        <CatalogSection />
        <LodgingSection />
        <BiodiversitySection />
        <FieldSchoolSection />
      </main>

      <Footer />

      {/* Acceso flotante discreto a WhatsApp */}
      <a
        href={whatsappFlotante}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a Granja Ovina La Flora por WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-4 py-3 text-sm font-semibold text-[#FDFBF7] shadow-lg shadow-[#1B4332]/25 ring-2 ring-[#FDFBF7] transition-all hover:scale-105 hover:bg-[#40916C]"
      >
        <MessageCircle className="h-5 w-5 text-[#D4A373]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
