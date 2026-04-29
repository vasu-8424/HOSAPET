import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Music, Palette, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const programDetails = [
  {
    id: "playgroup",
    title: "Playgroup",
    age: "1.5 - 2.5 Years",
    duration: "2 - 3 Hours/Day",
    description: "Our Playgroup program provides a gentle transition from home to school. We focus on creating a safe, loving environment where toddlers can explore, socialize, and develop basic motor skills through sensory play.",
    activities: ["Sensory Play", "Storytelling", "Music & Movement", "Free Play"],
    color: "bg-pink-50 border-pink-100 text-pink-700",
    iconBg: "bg-pink-100 text-pink-600",
    imageUrl: "https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "nursery",
    title: "Nursery",
    age: "2.5 - 3.5 Years",
    duration: "3 - 4 Hours/Day",
    description: "In Nursery, children engage in structured play that builds foundational skills in communication, problem-solving, and independence. Our curriculum encourages curiosity and a love for learning.",
    activities: ["Alphabet & Numbers", "Art & Craft", "Nature Walk", "Role Play"],
    color: "bg-yellow-50 border-yellow-100 text-yellow-700",
    iconBg: "bg-yellow-100 text-yellow-600",
    imageUrl: "https://images.unsplash.com/photo-1537655780520-1e392ead81f2?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "kindergarten",
    title: "Kindergarten (LKG & UKG)",
    age: "3.5 - 5.5 Years",
    duration: "4 - 5 Hours/Day",
    description: "The Kindergarten program is a comprehensive school readiness program. It focuses on phonics, reading, basic math concepts, and general awareness, ensuring children are fully prepared for primary school.",
    activities: ["Reading & Writing", "Basic Math Activity", "Science Experiments", "Physical Training"],
    color: "bg-primary-50 border-primary-100 text-primary-700",
    iconBg: "bg-primary-100 text-primary-600",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600&h=400"
  }
];

const Programs = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      {/* Header */}
      <div className="bg-yellow-400 py-16 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10 mix-blend-multiply"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-slate-800 mb-4"
          >
            Academic Programs
          </motion.h1>
          <p className="text-slate-700 max-w-2xl mx-auto text-lg font-medium">
            Discover our comprehensive learning programs tailored to your child's developmental milestones.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="space-y-24">
          {programDetails.map((program, index) => (
            <motion.div 
              key={program.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <div className="relative">
                   <div className={`absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] -z-10 ${program.color} opacity-50`}></div>
                   <img 
                      src={program.imageUrl} 
                      alt={program.title} 
                      className="w-full h-[400px] object-cover rounded-[2.5rem] shadow-xl"
                   />
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border ${program.color}`}>
                  Ages: {program.age}
                </div>
                <h2 className="text-3xl font-bold text-slate-800">{program.title}</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {program.description}
                </p>
                
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                   <BookOpen size={20} className={program.iconBg.replace('bg-', 'text-').split(' ')[1]} />
                   Duration: {program.duration}
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <h4 className="font-bold text-slate-800 mb-4">Key Activities</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {program.activities.map((act, i) => (
                       <div key={i} className="flex items-center gap-2 text-slate-600">
                         <div className={`w-2 h-2 rounded-full ${program.color.split(' ')[0]}`}></div>
                         {act}
                       </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                   <Link to="/contact">
                     <button className="bg-slate-800 text-white px-8 py-3 rounded-full font-semibold hover:bg-slate-700 transition-colors shadow-lg border-2 border-slate-800">
                       Enquire Now
                     </button>
                   </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;
