import { ArrowRight, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <header className="relative min-h-[85vh] flex items-center bg-concrete overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1920')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-concrete via-concrete/80 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 w-full py-20 flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/3 flex justify-center md:justify-start"
        >
          <img src="https://i.imgur.com/8r1xH0u.png" alt="Prodigy Logo" className="w-full max-w-[300px] md:max-w-[400px] h-auto object-contain drop-shadow-2xl" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-2/3 max-w-[800px]"
        >
          <div className="inline-flex items-center gap-2 border border-primary/30 bg-primary/10 text-primary px-4 py-1.5 text-xs font-bold tracking-widest mb-8">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            EMPRESA CONSTRUCTORA LÍDER
          </div>
          
          <h1 className="text-[clamp(3rem,6vw,5.5rem)] text-coal mb-6 font-display font-extrabold leading-[1.05] tracking-tight">
            CONSTRUIMOS EL FUTURO CON <span className="text-primary">SOLIDEZ Y PRECISIÓN</span>
          </h1>
          
          <p className="text-lg text-gray-text max-w-[600px] mb-10 leading-relaxed font-sans">
            Especialistas en obras civiles, remodelaciones y proyectos llave en mano. Más de una década transformando ideas en estructuras que perduran.
          </p>
          
          <div className="flex flex-wrap gap-4 font-display font-bold text-sm tracking-wider">
            <a href="#contacto" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white hover:bg-primary-hover transition-colors">
              SOLICITAR PRESUPUESTO
              <ArrowRight size={18} />
            </a>
            <a href="#proyectos" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-coal border border-border hover:border-primary transition-colors">
              VER PROYECTOS
              <FileText size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
