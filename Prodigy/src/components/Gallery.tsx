import { motion } from 'motion/react';

const projects = [
  { img: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'RESIDENCIA MODERNA', category: 'Vivienda Nueva' },
  { img: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'RENOVACIÓN INTERIOR', category: 'Remodelación' },
  { img: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'ESPACIOS ABIERTOS', category: 'Arquitectura Interior' },
  { img: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'ACABADOS PREMIUM', category: 'Baños y Cocinas' },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-white" id="proyectos">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between items-end mb-16 max-md:flex-col max-md:items-start max-md:gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary"></div>
              <p className="font-display text-primary text-sm font-bold tracking-widest">PORTAFOLIO</p>
            </div>
            <h2 className="text-[clamp(2.5rem,4vw,3.5rem)] text-coal font-display font-extrabold leading-tight">
              PROYECTOS DESTACADOS
            </h2>
          </div>
          <a href="#contacto" className="text-coal hover:text-primary font-display text-sm font-bold tracking-widest transition-colors flex items-center gap-2">
            INICIAR UN PROYECTO <span className="text-primary">→</span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden bg-steel aspect-[4/3]"
            >
              <img 
                src={project.img} 
                alt={project.title} 
                loading="lazy"
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal/90 via-coal/20 to-transparent flex flex-col justify-end p-8">
                <p className="text-primary font-display text-xs font-bold tracking-widest mb-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {project.category}
                </p>
                <h3 className="font-display text-2xl font-bold text-white tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
