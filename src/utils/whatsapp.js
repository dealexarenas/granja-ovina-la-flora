import { granjaData } from '../data/granjaData';

/**
 * Genera un enlace directo a WhatsApp (wa.me) con mensaje prellenado y codificado.
 */
export function buildWhatsAppUrl(mensaje) {
  const numeroLimpio = (granjaData.identidad.whatsappNumero || '').replace(/\D/g, '');
  const texto = encodeURIComponent(
    mensaje || 'Hola Granja Ovina La Flora, me gustaría recibir más información.'
  );
  return `https://wa.me/${numeroLimpio}?text=${texto}`;
}
