import { motion } from 'motion/react';

export default function CTA() {
  return (
    <section className="py-24 bg-primary text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-[1000px] mx-auto px-6"
      >
        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-display font-extrabold leading-tight text-white mb-6">
          ¿LISTO PARA CONSTRUIR SU PRÓXIMO PROYECTO?
        </h2>
        <p className="text-xl text-white/90 max-w-[700px] mx-auto mb-10 font-sans">
          Solicite una evaluación técnica y presupuesto detallado sin costo. Nuestro equipo de expertos está listo para asesorarle.
        </p>
        <a 
          href="#contacto" 
          className="inline-block bg-coal text-white px-10 py-4 font-display font-bold tracking-widest hover:bg-steel transition-colors"
        >
          CONTACTAR AHORA
        </a>
      </motion.div>
    </section>
  );
}
