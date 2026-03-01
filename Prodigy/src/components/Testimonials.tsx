import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  { text: "Excelente trabajo. El equipo muy humano y profesional, en todo momento dispuestos a buscar la mejor solución. Muy agradecida.", author: "Mariela Vachetta", role: "Propietaria" },
  { text: "Profesionales y amables. Cumplieron con el trabajo en el tiempo acordado. Súper recomendable.", author: "Adriana Alfonso", role: "Cliente Residencial" },
  { text: "Excelente trabajo realizado! Personal de confianza y muy prolijo para trabajar. Recomendable!", author: "Adriana Pereyra", role: "Cliente Comercial" },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-concrete" id="testimonios">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-8 bg-primary"></div>
            <p className="font-display text-primary text-sm font-bold tracking-widest">RESEÑAS</p>
            <div className="h-[1px] w-8 bg-primary"></div>
          </div>
          <h2 className="text-[clamp(2.5rem,4vw,3.5rem)] text-coal font-display font-extrabold leading-tight">
            LA PALABRA DE NUESTROS CLIENTES
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-1">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white p-10 border border-border relative"
            >
              <Quote size={40} className="text-concrete absolute top-6 right-6" />
              <div className="flex gap-1 text-primary mb-6">
                {[1,2,3,4,5].map(star => <span key={star}>★</span>)}
              </div>
              <p className="text-gray-text mb-8 leading-relaxed min-h-[80px]">"{t.text}"</p>
              <div>
                <h4 className="font-display font-bold text-coal text-sm tracking-wider uppercase">{t.author}</h4>
                <p className="text-xs text-gray-text mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
