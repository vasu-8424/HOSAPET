import { MapPin, Phone, Mail } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import BusinessHours from '../components/BusinessHours';
import QRSection from '../components/QRSection';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary-500 py-16 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Get in Touch
          </motion.h1>
          <p className="text-primary-100 max-w-2xl mx-auto text-lg">
            We are always happy to answer your questions and provide more information about our school.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Contact Details</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Phone</h4>
                    <a href="tel:+919380055818" className="text-slate-600 hover:text-primary-500 transition-colors mt-1 block">
                      9380055818
                    </a>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Email Address</h4>
                    <a href="mailto:dpps2324@gmail.com" className="text-slate-600 hover:text-primary-500 transition-colors mt-1 block">
                      dpps2324@gmail.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Our Location</h4>
                    <p className="text-slate-600 mt-1 leading-relaxed text-sm">
                      Plot No.1, 2nd Ward, Tungabhadra Colony, 
                      Behind ISR Factory, Ring Road, 
                      Near HUDA Office, Hospet – 583201
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <BusinessHours />
            <QRSection />
          </div>

          {/* Right Column - Form & Map */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <ContactForm />
            </motion.div>
            
            {/* Map Embed */}
            <div className="bg-white p-4 rounded-3xl shadow-lg border border-slate-100 h-[400px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15383.037233979774!2d76.38870195!3d15.2818956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb775a004fb0f4b%3A0x6335f6f3cc9b251!2sHospet%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '1.5rem' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="DPPS Hospet Location Map"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
