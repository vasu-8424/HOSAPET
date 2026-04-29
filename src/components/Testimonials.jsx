import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Parent",
    text: "Admitting my child to DPPS Hospet was the best decision. The teachers are so loving and the environment is extremely safe and nurturing.",
    rating: 5
  },
  {
    name: "Rahul Desai",
    role: "Parent",
    text: "The play-based learning approach here is fantastic. I've seen a remarkable improvement in my son's social and cognitive skills.",
    rating: 5
  },
  {
    name: "Kavya Reddy",
    role: "Parent",
    text: "Very neat and hygienic premises. The staff is highly cooperative and the management is always transparent with parents.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-soft-gradient-2 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full opacity-50 -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">What Parents Say</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Don't just take our word for it. Hear from our wonderful parent community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 hover:shadow-xl transition-shadow relative"
            >
              <div className="text-4xl text-pink-200 absolute top-4 right-6 font-serif">"</div>
              <div className="flex gap-1 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-600 mb-6 italic min-h-[100px]">"{item.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-pink-200 rounded-full flex items-center justify-center font-bold text-slate-700">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
