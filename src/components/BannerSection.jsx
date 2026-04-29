import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BannerSection = () => {
  return (
    <section className="bg-gradient-to-r from-tyellow-400 to-tred-300 py-16 md:py-20 relative overflow-hidden text-slate-800">
      {/* Decorative stars/background elements */}
      <div className="absolute top-10 right-[40%] text-white text-3xl font-black opacity-40 rotate-[20deg]">+</div>
      <div className="absolute bottom-10 left-[10%] text-white text-4xl font-black opacity-30 rotate-[-15deg]">*</div>
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Content Left */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 lg:w-5/12 ml-auto"
          >
            <h2 className="text-sm font-black tracking-widest uppercase mb-2 opacity-80">Join Our Community</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 text-white drop-shadow-md">
              Enrollment <br/> Open Now — <br/> Register!
            </h3>
            <p className="text-lg font-bold text-white/90 mb-8 max-w-sm">
              Limited seats available for the upcoming academic session. Experience the best early childhood education.
            </p>
            
            <Link to="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-tcyan-500 text-white px-8 py-3 rounded-full font-black shadow-xl border-b-4 border-tcyan-700 hover:bg-tcyan-400 hover:border-tcyan-600 active:border-b-0 active:translate-y-1 transition-all uppercase tracking-wide"
              >
                Learn More
              </motion.button>
            </Link>
          </motion.div>

          {/* Image Right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:w-1/2 lg:w-7/12 relative flex justify-center mt-10 md:mt-0"
          >
             <img 
               src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800&h=600" 
               alt="Kids Enrolling" 
               className="w-full max-w-[500px] h-auto object-cover rounded-[3rem] shadow-2xl relative z-10"
             />
             
             {/* Large "ENROLL NOW" Sticker */}
             <motion.div 
                animate={{ rotate: [0, 10, 0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                className="absolute -right-4 md:-right-10 top-1/2 -translate-y-1/2 bg-tcyan-400 w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center text-center shadow-xl z-20 border-8 border-dashed border-tcyan-200"
             >
                <span className="text-white font-black text-xl md:text-3xl leading-none">
                  ENROLL<br/>NOW
                </span>
             </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BannerSection;
