import { lazy, Suspense } from 'react';
import { Loader2, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AdminSection from './components/AdminSection';
import CatalogSection from './components/CatalogSection';
import LodgingSection from './components/LodgingSection';
import BiodiversitySection from './components/BiodiversitySection';
import FieldSchoolSection from './components/FieldSchoolSection';
import Footer from './components/Footer';
import { GranjaProvider, useGranja } from './context/GranjaContext';
import { usePathname } from './utils/navigation';
import { buildWhatsAppUrl } from './utils/whatsapp';

const AdminPage = lazy(() => import('./components/admin/AdminPage'));

function PublicSite() {
  const { granjaData } = useGranja();

  const whatsappFlotante = buildWhatsAppUrl(
    'Hola Granja Ovina La Flora, tengo una consulta sobre productos, animales o hospedaje.',
    granjaData.identidad.whatsappNumero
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

function AppRouter() {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';

  if (normalizedPath === '/admin') {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFBF7] text-[#1B4332]">
            <Loader2 className="h-8 w-8 animate-spin text-[#40916C]" />
            <p className="mt-3 text-sm font-medium text-[#52605A]">
              Cargando Modo Administrador...
            </p>
          </div>
        }
      >
        <AdminPage />
      </Suspense>
    );
  }

  return <PublicSite />;
}

export default function App() {
  return (
    <GranjaProvider>
      <AppRouter />
    </GranjaProvider>
  );
}
