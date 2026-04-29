import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  {
    title: "Playgroup",
    age: "1.5 - 2.5 Years",
    description: "A gentle introduction to learning through play, music, and socializing.",
    icon: "🎨",
    color: "from-pink-400 to-pink-500",
    bg: "bg-pink-50"
  },
  {
    title: "Nursery",
    age: "2.5 - 3.5 Years",
    description: "Developing foundational skills with interactive activities and creative expression.",
    icon: "🧩",
    color: "from-yellow-400 to-amber-500",
    bg: "bg-yellow-50"
  },
  {
    title: "Kindergarten",
    age: "3.5 - 5.5 Years",
    description: "Formal school readiness program focusing on pre-reading, writing and math.",
    icon: "📚",
    color: "from-primary-400 to-primary-500",
    bg: "bg-primary-50"
  }
];

const ProgramCards = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
         <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Our Programs</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Tailored educational stages designed to nurture your child's specific developmental needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-slate-100 group hover:shadow-2xl transition-all duration-300"
            >
              <div className={`h-32 bg-gradient-to-r ${program.color} p-6 flex flex-col justify-end relative overflow-hidden`}>
                <span className="text-6xl absolute -top-4 -right-4 opacity-50 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">{program.icon}</span>
                <h3 className="text-2xl font-bold text-white relative z-10">{program.title}</h3>
              </div>
              <div className="p-8">
                <div className="inline-block px-3 py-1 bg-slate-100 rounded-full text-sm font-medium text-slate-600 mb-4">
                  Age: {program.age}
                </div>
                <p className="text-slate-600 mb-6 min-h-[80px]">{program.description}</p>
                <Link to="/programs" className={`inline-flex items-center gap-2 font-bold text-transparent bg-clip-text bg-gradient-to-r ${program.color} group-hover:gap-4 transition-all`}>
                  Learn more <ArrowRight size={18} className="text-current" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramCards;
