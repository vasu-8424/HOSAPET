import { motion } from 'framer-motion';
import FeatureCards from '../components/FeatureCards';

const About = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-pink-500 py-16 mb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-400 rounded-full blur-3xl opacity-50 mix-blend-screen"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            About DPPS Hospet
          </motion.h1>
          <p className="text-pink-100 max-w-2xl mx-auto text-lg">
            Building a strong foundation for the leaders of tomorrow.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 max-w-6xl mx-auto">
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Welcome to Our School</h2>
            <p className="text-slate-600 leading-relaxed mb-4 text-lg">
              Delhi Public Play School (DPPS), Hospet is dedicated to providing a nurturing, stimulating, and safe environment for young children. We believe that early childhood education is the most critical phase in a child's development.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg mb-8">
              Our curriculum is a blend of traditional values and modern play-based methodologies, ensuring holistic development focusing on cognitive, emotional, social, and physical growth.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100 border-dashed">
                <h3 className="font-bold text-2xl text-primary-600 mb-1">10+</h3>
                <p className="text-sm font-medium text-slate-600">Years of Experience</p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 border-dashed">
                <h3 className="font-bold text-2xl text-yellow-600 mb-1">500+</h3>
                <p className="text-sm font-medium text-slate-600">Happy Kids</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative"
          >
             <div className="absolute inset-0 bg-pink-200 transform translate-x-4 translate-y-4 rounded-3xl -z-10"></div>
             <img 
               src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800&h=600" 
               alt="Children learning" 
               className="rounded-3xl shadow-xl w-full object-cover h-[450px]"
             />
          </motion.div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-400 to-primary-600 p-10 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden"
          >
            <div className="absolute -bottom-6 -right-6 text-[10rem] opacity-20">👁️</div>
            <h3 className="text-3xl font-bold mb-4 relative z-10">Our Vision</h3>
            <p className="text-primary-50 text-lg leading-relaxed relative z-10">
              To be a premier institution in early childhood education that inspires lifelong learning, creativity, and compassion in every child.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, delay: 0.2 }}
            className="bg-gradient-to-br from-yellow-400 to-amber-500 p-10 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden"
          >
             <div className="absolute -bottom-6 -right-6 text-[10rem] opacity-20">🎯</div>
            <h3 className="text-3xl font-bold mb-4 relative z-10">Our Mission</h3>
            <p className="text-amber-50 text-lg leading-relaxed relative z-10">
              To provide a safe, joyful, and stimulating environment where children can discover their full potential through play, exploration, and guided learning.
            </p>
          </motion.div>
        </div>

        {/* We can just show the FeatureCards here again since it's the "Why Choose Us" */}
        <div className="mt-10">
           <FeatureCards />
        </div>
      </div>
    </div>
  );
};

export default About;
