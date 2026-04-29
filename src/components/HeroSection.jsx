import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const sliderImages = [
  "/DSC_6936.JPG",
  "/DSC_7027.JPG",
  "/A09_0339.JPG"
];

// Fallback high-res rectangular masks if transparency fails
const fallbackImages = [
  "/DSC_6936.JPG",
  "/DSC_7027.JPG",
  "/A09_0339.JPG"
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    }, 5000); // Fades to next image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <section className="relative overflow-hidden w-full min-h-[700px] md:min-h-[800px] bg-white flex items-center">
      
      {/* Automatic Blurred 4K Background */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-white">
         <AnimatePresence>
             <motion.img 
                key={currentIndex}
                src={fallbackImages[currentIndex]}
                alt="Blurred Background"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 w-full h-full object-cover blur-sm"
             />
         </AnimatePresence>
         {/* Light overlay so dark text is perfectly readable */}
         <div className="absolute inset-0 bg-pink-50/70 backdrop-blur-sm z-10"></div>
      </div>

      {/* Decorative Yellow Circles and Shapes */}
      <div className="absolute top-[30%] left-[45%] w-16 h-16 bg-[#eab308] rounded-full opacity-30 blur-sm z-10"></div>
      <div className="absolute bottom-[20%] right-[10%] w-64 h-64 bg-white rounded-full opacity-60 blur-xl z-10"></div>

      <div className="container mx-auto px-4 md:px-8 xl:px-24 relative z-20 w-full h-full flex items-center md:pt-16">
        
        <div className="flex flex-col lg:flex-row items-center w-full justify-between h-full pt-20 lg:pt-0">
          
          {/* Main Typography & CTA (Left side) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-[45%] text-left z-20 relative"
          >
            {/* Floating squiggle */}
            <div className="absolute -top-10 right-10">
              <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 20C10 -5 20 -5 26 20C32 45 42 45 48 20C54 -5 60 0 60 0" stroke="#facc15" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            {/* Floating C-shape */}
            <div className="absolute top-20 -left-12 rotate-45">
               <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 20A16 16 0 1 0 20 4" stroke="#facc15" strokeWidth="8" strokeLinecap="round"/>
               </svg>
            </div>

            {/* Floating Plus */}
            <div className="absolute -bottom-16 right-0">
               <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 0V30M0 15H30" stroke="#facc15" strokeWidth="6" strokeLinecap="round"/>
               </svg>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.2] mb-6 text-[#2e266d] drop-shadow-sm tracking-tight">
              The Biggest Playschool <br /> 
              <span className="text-[#fae30a] drop-shadow-[0_4px_4px_rgba(0,0,0,0.1)]" style={{ WebkitTextStroke: "2px #2e266d" }}>in Hospet</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-700 font-bold mb-8">
              Admissions Open 2026-27
            </p>
            
            <Link to="/admissions">
               <motion.button 
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#fae30a] text-slate-900 px-8 py-3 rounded-md rounded-tr-[1.5rem] rounded-bl-[1.5rem] font-bold shadow-lg hover:bg-yellow-400 transition flex items-center gap-2 text-lg"
                >
                  Enroll Now <ArrowRight size={20} />
                </motion.button>
            </Link>
          </motion.div>

          {/* Sliding Image Carousel (Center Right) */}
          <div className="lg:w-[50%] relative flex justify-center items-center h-[500px] md:h-[600px] z-20 mt-16 lg:mt-0">
             
             {/* Yellow Abstract Wave Backdrop for the Image */}
             <div className="absolute inset-0 m-auto w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-[#fae30a] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-[spin_20s_linear_infinite] z-0 shadow-lg"></div>
             
             {/* Pink circle outline decoration */}
             <div className="absolute top-10 right-10 w-24 h-24 rounded-full border-2 border-slate-400 border-dashed opacity-50 flex items-center justify-center z-10">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="1.5"><path d="M12 2L22 12L12 22L2 12V2H12Z"/></svg>
             </div>
             
             {/* Concentric circles decoration */}
             <div className="absolute top-1/2 left-0 w-24 h-24 hidden md:flex items-center justify-center z-10 opacity-40">
                <div className="absolute inset-0 border border-slate-600 rounded-full"></div>
                <div className="absolute inset-2 border border-slate-600 rounded-full"></div>
                <div className="absolute inset-4 border border-slate-600 rounded-full"></div>
                <div className="absolute inset-6 border border-slate-600 rounded-full"></div>
             </div>

             {/* The Image Slider */}
             <div className="relative w-full h-full z-20 flex justify-center items-center rounded-full overflow-visible">
                <AnimatePresence mode='wait'>
                   <motion.img
                      key={currentIndex}
                      src={imageError ? fallbackImages[currentIndex] : sliderImages[currentIndex]}
                      alt="School Children Carousel"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.8 }}
                      onError={handleImageError}
                      className={
                        imageError 
                        ? "w-[280px] h-[280px] md:w-[400px] md:h-[400px] object-cover rounded-full shadow-2xl border-[10px] border-white drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)]" 
                        : "w-full max-w-[600px] h-[300px] md:h-[400px] object-cover rounded-[2.5rem] border-[8px] border-white shadow-2xl drop-shadow-[0_20px_30px_rgba(0,0,0,0.2)]"
                      }
                   />
                </AnimatePresence>
             </div>
             
             {/* Simple carousel indicators */}
             <div className="absolute -bottom-4 left-0 right-0 flex justify-center gap-2 z-30">
                {sliderImages.map((_, index) => (
                   <button 
                     key={index} 
                     onClick={() => setCurrentIndex(index)}
                     className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-slate-800' : 'bg-white/80 border border-slate-800/30'}`}
                     aria-label={`Go to slide ${index + 1}`}
                   />
                ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
