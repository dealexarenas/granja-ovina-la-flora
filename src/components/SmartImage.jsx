import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';

/**
 * Ilustraciones vectoriales orgánicas minimalistas para cuando una foto real
 * todavía no se ha cargado en `src/data/granjaData.js`.
 */
function OrganicIllustration({ variant }) {
  switch (variant) {
    case 'oveja':
    case 'cordero':
    case 'producto-cordero':
      return (
        <svg viewBox="0 0 240 160" className="w-40 h-28 text-[#1B4332]/75" fill="none" aria-hidden="true">
          {/* Colinas suaves */}
          <path d="M12 132C52 108 108 106 154 126C184 138 206 130 228 120" stroke="#40916C" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
          <path d="M24 142C76 126 140 128 216 142" stroke="#D4A373" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          {/* Silueta orgánica de oveja */}
          <path
            d="M84 98C74 98 66 90 68 80C62 72 68 58 80 58C86 48 102 46 112 52C122 44 140 48 144 60C156 62 162 76 154 86C156 96 146 104 134 102C124 108 106 108 98 102C92 104 88 102 84 98Z"
            fill="#FDFBF7"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Cabeza */}
          <path
            d="M150 68C160 64 174 68 178 78C180 86 172 94 162 92C156 91 151 86 149 80"
            fill="#F5EFE6"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Oreja */}
          <path d="M158 66C153 60 144 62 146 68" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Ojo */}
          <circle cx="166" cy="77" r="2" fill="currentColor" />
          {/* Patas */}
          <path d="M94 104V124M106 106V124M132 104V124M144 102V124" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          {/* Sol y brote */}
          <circle cx="52" cy="40" r="10" fill="#D4A373" opacity="0.35" />
          <path d="M196 118C196 106 206 100 212 100C212 110 206 118 196 118Z" fill="#40916C" opacity="0.4" />
        </svg>
      );

    case 'gallina':
      return (
        <svg viewBox="0 0 240 160" className="w-40 h-28 text-[#1B4332]/75" fill="none" aria-hidden="true">
          <path d="M22 134C80 120 160 120 218 134" stroke="#40916C" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
          {/* Cuerpo gallina */}
          <path
            d="M78 88C78 68 96 58 118 64C128 66 138 62 146 54C152 48 164 52 164 64C164 78 156 108 122 108C94 108 78 102 78 88Z"
            fill="#FDFBF7"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Cola */}
          <path d="M78 84C66 76 62 62 72 56C76 64 82 70 88 74" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Cresta */}
          <path d="M148 52C148 44 156 42 158 48C162 44 168 48 165 55" stroke="#D4A373" strokeWidth="2.8" strokeLinecap="round" />
          {/* Pico y ojo */}
          <path d="M164 64L174 68L164 72" fill="#D4A373" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="156" cy="63" r="2" fill="currentColor" />
          {/* Ala */}
          <path d="M104 82C114 78 130 82 134 92C122 96 108 94 104 82Z" stroke="#40916C" strokeWidth="2.2" />
          {/* Patas */}
          <path d="M114 108V125M128 108V125M108 125H120M122 125H134" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'huevos':
      return (
        <svg viewBox="0 0 240 160" className="w-40 h-28 text-[#1B4332]/75" fill="none" aria-hidden="true">
          {/* Nido / canasta */}
          <path d="M54 104C58 128 84 136 120 136C156 136 182 128 186 104H54Z" fill="#F5EFE6" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M68 116H172M82 126H158" stroke="#D4A373" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          {/* Tres huevos de campo */}
          <ellipse cx="94" cy="92" rx="18" ry="24" transform="rotate(-12 94 92)" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.6" />
          <ellipse cx="146" cy="92" rx="18" ry="24" transform="rotate(12 146 92)" fill="#F7EDE2" stroke="currentColor" strokeWidth="2.6" />
          <ellipse cx="120" cy="84" rx="20" ry="27" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.8" />
          {/* Hoja decorativa */}
          <path d="M174 72C184 58 200 58 202 68C194 78 182 80 174 72Z" fill="#40916C" opacity="0.35" />
        </svg>
      );

    case 'ave':
      return (
        <svg viewBox="0 0 240 160" className="w-40 h-28 text-[#1B4332]/75" fill="none" aria-hidden="true">
          {/* Rama */}
          <path d="M36 124C94 108 152 104 208 114" stroke="#D4A373" strokeWidth="3" strokeLinecap="round" />
          <path d="M168 108C176 94 190 92 194 98C186 108 176 110 168 108Z" fill="#40916C" opacity="0.4" />
          {/* Ave posada */}
          <path
            d="M84 98C92 72 114 58 136 62C146 64 152 72 150 82C146 96 128 106 102 106L70 116L84 98Z"
            fill="#FDFBF7"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M150 72L164 70L152 79" fill="#D4A373" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="140" cy="72" r="2.2" fill="currentColor" />
          <path d="M104 86C116 78 130 78 136 86C124 94 112 94 104 86Z" stroke="#40916C" strokeWidth="2.4" />
          <path d="M114 106L112 114M124 105L124 112" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'flora':
      return (
        <svg viewBox="0 0 240 160" className="w-40 h-28 text-[#1B4332]/75" fill="none" aria-hidden="true">
          <path d="M120 138V72" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          {/* Hojas */}
          <path d="M120 116C98 114 84 100 84 88C100 88 114 98 120 116Z" fill="#40916C" opacity="0.32" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M120 108C142 104 158 90 158 78C140 78 126 88 120 108Z" fill="#40916C" opacity="0.22" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Flor botánica */}
          <circle cx="120" cy="54" r="10" fill="#D4A373" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="120" cy="34" r="10" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="139" cy="48" r="10" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="132" cy="69" r="10" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="108" cy="69" r="10" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="101" cy="48" r="10" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="120" cy="54" r="7" fill="#D4A373" />
        </svg>
      );

    case 'hospedaje':
      return (
        <svg viewBox="0 0 240 160" className="w-44 h-30 text-[#1B4332]/75" fill="none" aria-hidden="true">
          {/* Montañas fondo */}
          <path d="M18 120L70 66L116 106L164 56L222 120" stroke="#40916C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.38" />
          <circle cx="182" cy="40" r="12" fill="#D4A373" opacity="0.4" />
          {/* Casa campesina */}
          <path d="M74 96L120 62L166 96" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="84" y="94" width="72" height="38" rx="3" fill="#FDFBF7" stroke="currentColor" strokeWidth="2.8" />
          <rect x="111" y="108" width="18" height="24" rx="2" fill="#D4A373" opacity="0.45" stroke="currentColor" strokeWidth="2.2" />
          <rect x="92" y="104" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="136" y="104" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <path d="M40 132H200" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />
        </svg>
      );

    case 'paisaje':
    default:
      return (
        <svg viewBox="0 0 240 160" className="w-44 h-28 text-[#1B4332]/75" fill="none" aria-hidden="true">
          <circle cx="176" cy="44" r="14" fill="#D4A373" opacity="0.4" />
          <path d="M16 124L74 64L126 110L168 72L224 124" fill="#E9F3EE" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M16 134C66 114 146 114 224 134" stroke="#40916C" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M62 124V104M56 110L62 102L68 110" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M188 124V100M180 108L188 98L196 108" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

/**
 * Componente inteligente de imagen:
 * - Si `src` tiene una ruta válida y carga correctamente, muestra la fotografía real.
 * - Si `src` está vacío, dice "en-preparacion" o falla al cargar, muestra un marco
 *   ilustrado limpio con la etiqueta "Foto real próximamente" para evitar imágenes rotas.
 */
export default function SmartImage({
  src,
  alt,
  variant = 'paisaje',
  aspectClass = 'aspect-[4/3]',
  className = '',
  placeholderLabel = 'Foto real próximamente',
  caption,
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const normalizedSrc = typeof src === 'string' ? src.trim() : '';
  const hasRealPhoto =
    normalizedSrc.length > 0 &&
    normalizedSrc.toLowerCase() !== 'en-preparacion' &&
    !hasError;

  if (hasRealPhoto) {
    return (
      <div className={`relative overflow-hidden bg-[#F5EFE6] ${aspectClass} ${className}`}>
        <img
          src={normalizedSrc}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {caption && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132F23]/80 via-[#132F23]/35 to-transparent px-4 py-3 text-xs text-[#FDFBF7]">
            {caption}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — ${placeholderLabel}`}
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F5EFE6] via-[#FDFBF7] to-[#E9F3EE] bg-botanical-grid ${aspectClass} ${className}`}
    >
      {/* Marco interior decorativo */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-[#1B4332]/15" />

      <OrganicIllustration variant={variant} />

      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#1B4332]/15 bg-[#FDFBF7]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#1B4332] shadow-xs backdrop-blur-xs">
        <Camera className="h-3.5 w-3.5 text-[#40916C]" />
        {placeholderLabel}
      </span>

      {caption && (
        <p className="mt-1.5 max-w-[85%] text-center text-[11px] text-[#52605A]">
          {caption}
        </p>
      )}
    </div>
  );
}
