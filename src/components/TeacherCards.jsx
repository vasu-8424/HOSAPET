import { motion } from 'framer-motion';

const teachers = [
  {
    name: "Mrs. Anjali Devi",
    role: "Principal & Head Educator",
    description: "With 15+ years of experience in early childhood education, Anjali leads our team with passion and dedication.",
    image: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&q=80&w=400&h=400",
    color: "bg-pink-100 text-pink-700"
  },
  {
    name: "Ms. Priya Singh",
    role: "Kindergarten Teacher",
    description: "Specializes in creative arts and makes learning alphabets an exciting journey for the little ones.",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&q=80&w=400&h=400",
    color: "bg-yellow-100 text-yellow-700"
  },
  {
    name: "Mrs. Kavita Rao",
    role: "Nursery Teacher",
    description: "A gentle and patient soul, Kavita ensures a smooth transition for toddlers into the schooling environment.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400",
    color: "bg-primary-100 text-primary-700"
  }
];

const TeacherCards = () => {
  return (
    <section className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Meet Our Educators</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">Trained professionals who care deeply about your child's well-being and early development.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {teachers.map((teacher, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all group"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={teacher.image} 
                alt={teacher.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              <div className="absolute bottom-4 left-6 text-white text-left">
                <span className={`px-3 py-1 text-xs font-bold rounded-full mb-2 inline-block shadow-sm ${teacher.color}`}>
                  {teacher.role}
                </span>
                <h3 className="text-2xl font-bold block">{teacher.name}</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-slate-600 mb-4">{teacher.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TeacherCards;
