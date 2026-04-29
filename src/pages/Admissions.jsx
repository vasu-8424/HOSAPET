import { motion } from 'framer-motion';
import { FileText, CheckCircle, Map, Edit3, Smile, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    icon: <Map size={32} />,
    title: "1. Inquiry & Visit",
    description: "Fill out our inquiry form online or visit the school for a guided tour of our colorful facilities.",
    color: "bg-pink-400",
    shadow: "shadow-pink-200",
    textHover: "group-hover:text-pink-500",
    delay: 0
  },
  {
    icon: <Edit3 size={32} />,
    title: "2. Application Form",
    description: "Submit the filled application form along with the necessary documentation and registration fee.",
    color: "bg-cyan-400",
    shadow: "shadow-cyan-200",
    textHover: "group-hover:text-cyan-500",
    delay: 0.2
  },
  {
    icon: <Smile size={32} />,
    title: "3. Interaction",
    description: "A fun, informal interaction session with the child and parents to understand the child's readiness.",
    color: "bg-yellow-400",
    shadow: "shadow-yellow-200",
    textHover: "group-hover:text-yellow-500",
    delay: 0.4
  },
  {
    icon: <Award size={32} />,
    title: "4. Confirmation",
    description: "Once approved, pay the admission fee to secure your child's seat for an amazing academic year!",
    color: "bg-green-400",
    shadow: "shadow-green-200",
    textHover: "group-hover:text-green-500",
    delay: 0.6
  }
];

const documents = [
  "Birth Certificate (Original + Copy)",
  "4 Passport Size Photographs of the Child",
  "1 Passport Size Photograph of each Parent",
  "Aadhar Card of the Child (if available)",
  "Aadhar Card of Parents",
  "Medical/Vaccination Record",
  "Previous School Report Card (for Nursery/KG)"
];

const Admissions = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50 overflow-hidden">
      {/* Header */}
      <div className="bg-primary-600 py-16 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        {/* Floating shapes */}
        <motion.div 
           animate={{ rotate: 360 }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute top-10 left-10 w-24 h-24 border-[8px] border-yellow-400 border-dashed rounded-full opacity-40 hidden md:block"
        ></motion.div>
        <motion.div 
           animate={{ y: [0, -20, 0] }}
           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-10 right-20 w-16 h-16 bg-pink-400 rounded-lg rotate-45 opacity-40 hidden md:block"
        ></motion.div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="text-5xl md:text-6xl font-black text-white mb-4 drop-shadow-md"
          >
            Admissions
          </motion.h1>
          <p className="text-primary-100 max-w-2xl mx-auto text-lg font-bold">
            Join the DPPS family! We make the admission process simple, transparent, and fun.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Animated Timeline UI */}
          <div className="lg:col-span-7 relative">
            <div className="text-center md:text-left mb-12">
               <h2 className="text-4xl font-black text-slate-800 inline-block relative">
                 Our Fun Process
                 <span className="absolute -bottom-2 left-0 right-0 h-2 bg-yellow-400 rounded-full"></span>
               </h2>
            </div>
            
            <div className="relative">
              {/* Playful dashed line instead of strict solid line */}
              <div className="absolute top-0 bottom-0 left-[38px] md:left-[46px] w-0 border-l-4 border-dashed border-slate-300 z-0 hidden sm:block"></div>

              <div className="space-y-10 sm:space-y-12">
                {steps.map((step, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ type: 'spring', bounce: 0.6, duration: 0.8, delay: step.delay }}
                    whileHover={{ scale: 1.03, x: 10 }}
                    className="relative flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 group cursor-pointer z-10"
                  >
                    {/* Bouncy Icon container */}
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                      className={`w-20 h-20 md:w-24 md:h-24 ${step.color} rounded-[2rem] flex items-center justify-center text-white shadow-xl ${step.shadow} flex-shrink-0 z-10 border-4 border-white transform rotate-3 group-hover:rotate-0 transition-transform`}
                    >
                      {step.icon}
                    </motion.div>
                    
                    {/* Content Card */}
                    <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-slate-100 flex-1 relative overflow-hidden group-hover:border-slate-200 transition-colors w-full text-center sm:text-left">
                      {/* Subtle background blob */}
                      <div className={`absolute -right-10 -top-10 w-32 h-32 ${step.color} rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500 ease-out`}></div>
                      
                      <h3 className={`font-black text-2xl mb-2 text-slate-800 transition-colors ${step.textHover}`}>
                         {step.title}
                      </h3>
                      <p className="text-slate-600 font-medium leading-relaxed relative z-10">
                         {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Documents & CTA */}
          <div className="lg:col-span-5 space-y-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', bounce: 0.4 }}
              className="bg-yellow-50 p-6 sm:p-8 rounded-[2.5rem] border-4 border-yellow-200 shadow-xl shadow-yellow-100/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-yellow-400 w-24 h-24 rounded-bl-full -mr-4 -mt-4 opacity-50"></div>
              
              <h2 className="text-3xl font-black text-slate-800 mb-8 flex items-center gap-3 relative z-10">
                <FileText className="text-yellow-600" size={32} /> Documents
              </h2>
              <ul className="space-y-4 relative z-10">
                {documents.map((doc, index) => (
                  <motion.li 
                     key={index}
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: 0.5 + (index * 0.1) }}
                     className="flex items-start gap-3 p-2 hover:bg-yellow-100 rounded-xl transition-colors"
                  >
                    <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={24} />
                    <span className="text-slate-700 font-bold">{doc}</span>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-slate-500 font-bold px-4 py-3 bg-white/60 rounded-xl relative z-10">
                * Please bring original documents for verification at the time of admission.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-cyan-400 to-blue-500 p-8 rounded-[2.5rem] shadow-xl text-center text-white relative overflow-hidden"
            >
              {/* Decorative rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-white/20 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-white/10 rounded-full"></div>
              
              <h3 className="text-3xl font-black mb-4 relative z-10">Ready to Join?</h3>
              <p className="text-blue-50 mb-8 font-medium relative z-10">
                Let's start your child's amazing journey! Download the form or contact us today.
              </p>
              <div className="flex flex-col gap-4 relative z-10">
                <motion.a 
                   href="/DPPS_Admission_Form.pdf"
                   download="DPPS_Admission_Form.pdf"
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className="bg-white text-blue-600 font-black py-4 px-8 rounded-full shadow-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-lg"
                >
                  <FileText size={24} /> Download Form
                </motion.a>
                <Link to="/contact">
                  <motion.button 
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                     className="bg-blue-600/50 hover:bg-blue-600 border-2 border-white/50 text-white font-bold py-4 px-8 rounded-full transition-colors w-full text-lg"
                  >
                    Contact Us
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Admissions;
