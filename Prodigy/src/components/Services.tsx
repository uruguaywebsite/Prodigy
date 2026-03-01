import { motion } from 'motion/react';
import { Home, Wrench, Maximize, Building, Grid, MessageSquare } from 'lucide-react';

const services = [
  { icon: Home, title: 'VIVIENDAS', desc: 'Construcción desde cero con diseño personalizado y entrega llave en mano.' },
  { icon: Wrench, title: 'REMODELACIONES', desc: 'Renovación integral de espacios residenciales y comerciales.' },
  { icon: Maximize, title: 'AMPLIACIONES', desc: 'Expansión de estructuras existentes con integración arquitectónica perfecta.' },
  { icon: Building, title: 'OBRAS CIVILES', desc: 'Proyectos de mediana y gran envergadura, estructuras de hormigón.' },
  { icon: Grid, title: 'MAMPOSTERÍA', desc: 'Trabajos de albañilería, muros, revestimientos y terminaciones de alta calidad.' },
  { icon: MessageSquare, title: 'ASESORAMIENTO', desc: 'Planificación de obra, presupuestos detallados y gestión de proyectos.' }
];

export default function Services() {
  return (
    <section className="py-24 bg-concrete" id="servicios">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-8 bg-primary"></div>
            <p className="font-display text-primary text-sm font-bold tracking-widest">ÁREAS DE EXPERTISE</p>
            <div className="h-[1px] w-8 bg-primary"></div>
          </div>
          <h2 className="text-[clamp(2.5rem,4vw,3.5rem)] text-coal font-display font-extrabold leading-tight max-w-[800px]">
            SOLUCIONES CONSTRUCTIVAS INTEGRALES
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white p-8 border border-border hover:border-primary transition-colors duration-300 group"
            >
              <div className="w-14 h-14 bg-concrete flex items-center justify-center text-coal mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <service.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-display font-bold text-coal mb-3 tracking-wide">{service.title}</h3>
              <p className="text-gray-text leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
