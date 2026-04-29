import { motion } from 'framer-motion';
import { Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const TemplateGrid = () => {
  return (
    <section className="py-20 bg-tbg">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Top 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          
          {/* Card 1: Playgroup (Pink) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-tred-400 rounded-[2.5rem] p-6 text-white h-[320px] flex flex-col relative overflow-hidden group shadow-md"
          >
            <h3 className="text-2xl font-black z-20">Playgroup</h3>
            <p className="font-semibold text-sm opacity-90 z-20">Ages 1.5 - 2.5</p>
            <div className="absolute inset-x-0 bottom-0 top-20 mt-4 px-4 pb-4 overflow-hidden rounded-[2rem]">
              <img 
                src="/DSC_7116.JPG" 
                alt="Playgroup" 
                className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700 origin-bottom shadow-md"
              />
            </div>
          </motion.div>

          {/* Card 2: Nursery (Cyan Background with Inner White) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, delay: 0.1 }}
            className="bg-tcyan-500 rounded-[2.5rem] p-3 h-[320px] shadow-md group relative cursor-pointer"
          >
             <div className="bg-white w-full h-full rounded-[2rem] overflow-hidden relative">
                <img 
                  src="/DSC_7374.JPG" 
                  alt="Nursery" 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-tcyan-500 shadow-xl z-10">
                   <Star size={20} fill="currentColor" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <h3 className="absolute bottom-6 left-6 text-2xl font-black text-white">Nursery</h3>
             </div>
          </motion.div>

          {/* Card 3: LKG (Yellow Background) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, delay: 0.2 }}
            className="bg-tyellow-400 rounded-[2.5rem] p-3 text-slate-800 h-[320px] relative overflow-hidden group shadow-md"
          >
            <div className="bg-white w-full h-full rounded-[2rem] overflow-hidden relative">
              <div className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-tyellow-500 shadow-xl z-20">
                 <Heart size={20} fill="currentColor" />
              </div>
              <img 
                 src="/DSC_7410.JPG"
                 alt="LKG"
                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <h3 className="absolute bottom-6 left-6 text-2xl font-black text-white">LKG</h3>
            </div>
          </motion.div>

          {/* Card 4: UKG (Pink Pattern) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, delay: 0.3 }}
            className="bg-tred-100 rounded-[2.5rem] p-6 text-tred-600 h-[320px] relative overflow-hidden group shadow-md flex flex-col"
          >
             <h3 className="text-2xl font-black z-20 self-end">UKG</h3>
             <div className="absolute inset-x-0 bottom-16 top-16 mx-4 mb-4 overflow-hidden rounded-[2rem]">
               <img 
                 src="/DSC_7605.JPG"
                 alt="UKG"
                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
               />
             </div>
             <div className="absolute bottom-6 my-auto left-0 right-0 text-center z-20">
                 <Link to="/programs">
                   <button className="bg-tcyan-500 text-white font-bold px-6 py-2 rounded-full shadow-lg hover:bg-tcyan-600 transition-colors">
                     View All
                   </button>
                 </Link>
             </div>
          </motion.div>

        </div>

        {/* Center "Shop Now" styled section (Admissions Button) */}
        <div className="flex flex-col items-center justify-center mb-20 text-center relative max-w-2xl mx-auto">
           {/* Decorative floating hearts around the button */}
           <div className="absolute top-1/2 -left-10 text-tyellow-500 rotate-12 opacity-80"><Heart fill="currentColor" size={32}/></div>
           <div className="absolute bottom-0 -right-5 text-tcyan-400 -rotate-12 opacity-80"><Heart fill="currentColor" size={40}/></div>
           <div className="absolute -top-10 right-10 text-tred-400 rotate-45 opacity-60"><Heart fill="currentColor" size={24}/></div>

           <Link to="/admissions" className="relative z-10">
              <motion.button 
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="bg-tyellow-400 text-slate-800 text-2xl font-black px-12 py-5 rounded-full shadow-xl shadow-tyellow-400/20 w-full md:w-auto"
              >
                  Apply Online
              </motion.button>
           </Link>
           <p className="mt-4 font-bold text-slate-500 text-sm tracking-wide uppercase">Admissions are open for the academic year</p>
        </div>

        {/* Bottom Wide Cards (Features) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Wide Card 1 */}
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-tcyan-500 col-span-1 rounded-[2.5rem] p-6 md:p-8 text-white h-[250px] relative overflow-hidden group shadow-lg flex flex-col justify-center"
           >
             <h3 className="text-3xl font-black mb-2 relative z-20 leading-tight drop-shadow-md">Safe<br/>Environment</h3>
             <p className="text-sm font-bold opacity-95 relative z-20 max-w-[200px]">CCTV & secure premises.</p>
             <img 
               src="/DSC_7612.JPG"
               alt="Safe"
               className="absolute right-0 top-0 bottom-0 h-full w-48 object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
               style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)' }}
             />
           </motion.div>

           {/* Wide Card 2 */}
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, delay: 0.1 }}
             className="bg-tred-400 col-span-1 rounded-[2.5rem] p-6 md:p-8 text-white h-[250px] relative overflow-hidden group shadow-lg flex justify-center items-center"
           >
             <h3 className="text-3xl font-black z-20 drop-shadow-md pb-4">Care & Love</h3>
             <img 
               src="/A09_0265.JPG"
               alt="Care"
               className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
             />
           </motion.div>

           {/* Wide Card 3 */}
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, delay: 0.2 }}
             className="bg-tcyan-600 col-span-1 rounded-[2.5rem] p-6 md:p-8 text-white h-[250px] relative overflow-hidden group shadow-lg flex flex-col justify-center items-end text-right"
           >
             <h3 className="text-3xl font-black mb-2 relative z-20 leading-tight drop-shadow-md">Outdoor<br/>Fun</h3>
             <p className="text-sm font-bold opacity-95 relative z-20 max-w-[200px]">Well-equipped play areas.</p>
             <img 
               src="/DSC_7265.JPG"
               alt="Fun"
               className="absolute left-0 top-0 bottom-0 h-full w-48 object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
               style={{ WebkitMaskImage: 'linear-gradient(to left, transparent, black 40%)' }}
             />
           </motion.div>
        </div>

      </div>
    </section>
  );
};

export default TemplateGrid;
