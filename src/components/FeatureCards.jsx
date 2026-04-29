import { Shield, Users, Lightbulb, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Shield size={32} className="text-primary-500" />,
    title: "Safe Environment",
    description: "CCTV surveillance and secure premises to ensure your child's complete safety at all times.",
    color: "bg-primary-50"
  },
  {
    icon: <Users size={32} className="text-pink-500" />,
    title: "Qualified Teachers",
    description: "Experienced and caring educators dedicated to early childhood development.",
    color: "bg-pink-50"
  },
  {
    icon: <Lightbulb size={32} className="text-yellow-500" />,
    title: "Play-Based Learning",
    description: "Interactive learning methods that make education fun and engaging for toddlers.",
    color: "bg-yellow-50"
  },
  {
    icon: <Home size={32} className="text-blue-500" />,
    title: "Modern Facilities",
    description: "Well-equipped activity rooms, outdoor play areas, and hygienic washrooms.",
    color: "bg-blue-50"
  }
];

const FeatureCards = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Why Choose Us?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We provide the perfect foundation for your child's journey into lifelong learning.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-3xl transition-shadow hover:shadow-xl border border-slate-100 ${feature.color}`}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
