import { motion } from 'framer-motion';

const images = [
  '/A09_0265.JPG',
  '/A09_0339.JPG',
  '/DSC_6936.JPG',
  '/DSC_7027.JPG',
  '/DSC_7034.JPG',
  '/DSC_7116.JPG',
  '/DSC_7265.JPG',
  '/DSC_7292.JPG',
  '/DSC_7374.JPG',
  '/DSC_7410.JPG',
  '/DSC_7605.JPG',
  '/DSC_7612.JPG',
];

const CampusGallery = () => {
  return (
    <section className="py-20 bg-pink-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 left-[10%] w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
        <div className="absolute top-40 right-[10%] w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
        <div className="absolute bottom-10 left-[40%] w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-[#2e266d] mb-4 drop-shadow-sm"
          >
            Our Vibrant Campus
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-700 font-bold"
          >
            A sneak peek into our colorful and joyful learning environment!
          </motion.p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 1 : -1, zIndex: 10 }}
              className="break-inside-avoid relative"
            >
              <img
                src={src}
                alt={`Campus view ${index + 1}`}
                className="w-full h-auto rounded-3xl shadow-xl border-[6px] border-white object-cover drop-shadow-md"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampusGallery;
