import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`bg-white sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-md py-2' : 'py-4 border-b border-border'}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
            <img src="https://i.imgur.com/8r1xH0u.png" alt="Prodigy Logo" className="h-12 w-auto object-contain" />
            <div className="font-display text-xl text-coal leading-none tracking-tight">
              <span className="font-extrabold">PRODIGY</span><br />
              <span className="text-[0.65rem] font-medium text-gray-text tracking-widest">CONSTRUCCIÓN Y REMODELACIONES</span>
            </div>
          </a>

          <ul className="hidden md:flex items-center gap-8 list-none font-display text-sm font-semibold tracking-wider">
            {['Nosotros', 'Servicios', 'Proyectos', 'Testimonios'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase()}`} 
                  className="text-coal hover:text-primary transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="#contacto" 
                className="bg-primary text-white px-6 py-3 hover:bg-primary-hover transition-colors"
              >
                PRESUPUESTO GRATIS
              </a>
            </li>
          </ul>

          <button 
            className="md:hidden p-2 text-coal"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-coal/80 z-[998] md:hidden" onClick={() => setMobileOpen(false)} />
      )}
      <div className={`fixed top-0 right-0 w-[300px] h-full bg-white z-[999] transition-transform duration-300 p-8 pt-20 shadow-2xl md:hidden ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button 
          className="absolute top-6 right-6 text-coal"
          onClick={() => setMobileOpen(false)}
        >
          <X size={28} />
        </button>
        <div className="flex flex-col gap-6 font-display">
          {['Nosotros', 'Servicios', 'Proyectos', 'Testimonios'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              className="block py-2 text-lg font-bold text-coal border-b border-border"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}
          <a 
            href="#contacto" 
            className="block text-center mt-4 bg-primary text-white px-6 py-4 font-bold"
            onClick={() => setMobileOpen(false)}
          >
            PRESUPUESTO GRATIS
          </a>
        </div>
      </div>
    </>
  );
}
