export default function Footer() {
  return (
    <footer className="bg-concrete text-gray-text pt-20 pb-8 border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-[2fr_1fr_1fr] gap-16 mb-16 max-lg:grid-cols-2 max-md:grid-cols-1">
          <div>
            <img src="https://i.imgur.com/8r1xH0u.png" alt="Prodigy Logo" className="h-16 w-auto object-contain mb-6" />
            <p className="text-sm leading-relaxed max-w-[400px]">
              Empresa constructora especializada en obras civiles, remodelaciones y proyectos residenciales. Compromiso, calidad y solidez en cada estructura que edificamos.
            </p>
          </div>
          <div>
            <h4 className="font-display text-coal text-sm font-bold tracking-widest mb-6">SERVICIOS</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#servicios" className="hover:text-primary transition-colors">Construcción de Viviendas</a></li>
              <li><a href="#servicios" className="hover:text-primary transition-colors">Remodelaciones Integrales</a></li>
              <li><a href="#servicios" className="hover:text-primary transition-colors">Ampliaciones</a></li>
              <li><a href="#servicios" className="hover:text-primary transition-colors">Obras Civiles</a></li>
              <li><a href="#servicios" className="hover:text-primary transition-colors">Mampostería y Terminaciones</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-coal text-sm font-bold tracking-widest mb-6">ENLACES</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#nosotros" className="hover:text-primary transition-colors">Nuestra Historia</a></li>
              <li><a href="#proyectos" className="hover:text-primary transition-colors">Portafolio de Proyectos</a></li>
              <li><a href="#testimonios" className="hover:text-primary transition-colors">Testimonios de Clientes</a></li>
              <li><a href="#contacto" className="hover:text-primary transition-colors">Solicitar Presupuesto</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex justify-between items-center text-xs flex-wrap gap-4 max-md:flex-col max-md:text-center">
          <span>© {new Date().getFullYear()} Prodigy Construcción y Remodelaciones. Todos los derechos reservados.</span>
          <span>Desarrollado en Uruguay</span>
        </div>
      </div>
    </footer>
  );
}
