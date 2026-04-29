import { useState } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.name || !formData.phone || !formData.message) {
      setStatus('Please fill in all fields.');
      return;
    }
    
    setStatus('Redirecting to WhatsApp...');
    
    // Construct WhatsApp message
    const phoneNumber = '919380055818'; // Phone number from Contact.jsx
    const text = `Hello DPPS Hospet!\n\nMy name is ${formData.name}.\nMy phone number is ${formData.phone}.\n\nMessage: ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
      setStatus('');
      setFormData({ name: '', phone: '', message: '' });
    }, 2000);
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100">
      <h3 className="text-2xl font-bold text-slate-800 mb-6">Send us a Message</h3>
      
      {status && (
        <div className={`p-4 rounded-xl mb-6 text-sm font-medium ${status.includes('success') ? 'bg-green-50 text-green-700' : status.includes('Sending') ? 'bg-blue-50 text-blue-700' : 'bg-red-50 text-red-700'}`}>
          {status}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Parent's Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="John Doe"
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="+91 98765 43210"
          />
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
            placeholder="I am interested in Nursery admission for my 3-year-old child."
          />
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-all"
        >
          <Send size={20} />
          Message on WhatsApp
        </motion.button>
      </form>
    </div>
  );
};

export default ContactForm;
