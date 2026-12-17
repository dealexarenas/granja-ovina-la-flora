import { granjaData as fallbackGranjaData } from '../data/granjaData';

/**
 * Genera un enlace directo a WhatsApp (wa.me) con mensaje prellenado y codificado.
 * Permite recibir un número dinámico desde Supabase o usar el respaldo local.
 */
export function buildWhatsAppUrl(mensaje, customNumero) {
  const rawNumero = customNumero || fallbackGranjaData.identidad.whatsappNumero || '';
  const numeroLimpio = String(rawNumero).replace(/\D/g, '');
  const texto = encodeURIComponent(
    mensaje || 'Hola Granja Ovina La Flora, me gustaría recibir más información.'
  );
  return `https://wa.me/${numeroLimpio}?text=${texto}`;
}
