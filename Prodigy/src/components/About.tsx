import { motion } from 'motion/react';
import { CheckSquare, HardHat, Ruler, Clock } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 bg-white" id="nosotros">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-2 gap-16 items-center max-lg:grid-cols-1">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Ingeniero en obra" 
                loading="lazy"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-coal text-white p-8 max-md:right-0 max-md:bottom-0 max-md:p-6">
              <h3 className="font-display text-5xl font-bold text-primary mb-1">10+</h3>
              <p className="font-display text-sm tracking-widest font-semibold">AÑOS DE<br/>EXPERIENCIA</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-10"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary"></div>
              <p className="font-display text-primary text-sm font-bold tracking-widest">NUESTRA HISTORIA</p>
            </div>
            <h2 className="text-[clamp(2.5rem,4vw,3.5rem)] text-coal mb-6 font-display font-extrabold leading-tight">
              EXCELENCIA EN CADA DETALLE CONSTRUCTIVO
            </h2>
            <p className="text-gray-text mb-6 leading-relaxed">
              Prodigy nació de la pasión por construir con calidad y el compromiso de brindar a cada cliente un servicio a la altura de sus expectativas. Desde nuestros inicios, hemos trabajado con dedicación para ganarnos la confianza de quienes nos eligen.
            </p>
            <p className="text-gray-text mb-10 leading-relaxed">
              Cada proyecto que emprendemos refleja nuestra filosofía: la combinación de materiales de primera calidad, mano de obra especializada y una atención al detalle que marca la diferencia.
            </p>

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 max-sm:grid-cols-1">
              {[
                { icon: CheckSquare, title: 'COMPROMISO', desc: 'Cumplimiento estricto' },
                { icon: HardHat, title: 'SEGURIDAD', desc: 'Estándares rigurosos' },
                { icon: Ruler, title: 'PRECISIÓN', desc: 'Atención al detalle' },
                { icon: Clock, title: 'PUNTUALIDAD', desc: 'Entregas a tiempo' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="text-primary mt-1">
                    <item.icon size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-coal text-sm tracking-wider mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-text">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
