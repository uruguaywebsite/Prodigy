import { Phone, Clock, MapPin } from 'lucide-react';

export default function Topbar() {
  return (
    <div className="bg-concrete text-gray-text text-xs py-2 border-b border-border">
      <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center flex-wrap gap-4 max-sm:justify-center">
        <div className="flex items-center gap-6 max-sm:gap-4 max-sm:flex-col">
          <span className="flex items-center gap-2">
            <Phone size={14} className="text-primary" />
            <a href="tel:094022087" className="hover:text-white transition-colors">094 022 087</a>
          </span>
          <span className="flex items-center gap-2">
            <Clock size={14} className="text-primary" />
            Lun - Sáb: 8:00 - 18:00
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-primary" />
            Montevideo, Uruguay
          </span>
        </div>
        <div className="flex items-center gap-2 text-coal font-medium">
          <span className="text-primary">★★★★★</span> 5.0 en Google Reviews
        </div>
      </div>
    </div>
  );
}
