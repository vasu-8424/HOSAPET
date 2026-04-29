import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';

const Gallery = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
       {/* Header */}
       <div className="bg-gradient-to-r from-teal-400 to-primary-500 py-16 mb-16 relative overflow-hidden text-center">
        <div className="absolute top-1/2 left-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 right-20 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Photo Gallery
          </motion.h1>
          <p className="text-teal-50 max-w-2xl mx-auto text-lg font-medium">
            Glimpses of everyday joy, learning, and celebrations at DPPS Hospet.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <GalleryGrid />
      </div>
    </div>
  );
};

export default Gallery;
