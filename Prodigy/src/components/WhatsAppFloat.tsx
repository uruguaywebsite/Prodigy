import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <a 
      href="https://wa.me/59894022087?text=Hola%2C%20me%20interesa%20solicitar%20un%20presupuesto%20para%20mi%20proyecto" 
      target="_blank" 
      rel="noopener noreferrer" 
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-7 right-7 z-[999] w-[60px] h-[60px] rounded-full bg-[#25d366] flex items-center justify-center shadow-[0_4px_18px_rgba(37,211,102,0.4)] transition-all duration-250 hover:scale-110 hover:shadow-[0_6px_24px_rgba(37,211,102,0.5)] animate-pulse-wa"
    >
      <MessageCircle size={32} color="white" fill="white" />
    </a>
  );
}
