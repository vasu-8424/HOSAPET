import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#5eaeb7] pt-16 pb-8 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 border-b border-white/20 pb-12">
          
          {/* Section 1 */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-xl mb-6">DPPS Hospet</h3>
            <ul className="space-y-3 font-medium text-white/90">
              <li><Link to="/about" className="hover:text-tyellow-400 transition-colors">About the School</Link></li>
              <li><Link to="/programs" className="hover:text-tyellow-400 transition-colors">Our Curriculum</Link></li>
              <li><Link to="/gallery" className="hover:text-tyellow-400 transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-xl mb-6">Contact</h3>
            <ul className="space-y-3 font-medium text-white/90">
              <li>Plot No.1, 2nd Ward, Tungabhadra Colony</li>
              <li>Behind ISR Factory, Ring Road</li>
              <li>Hospet – 583201</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-xl mb-6">Inquiries</h3>
            <ul className="space-y-3 font-medium text-white/90">
              <li>+91 93800 55818</li>
              <li>dpps2324@gmail.com</li>
              <li><Link to="/admissions" className="underline hover:text-tyellow-400">Apply for Admission</Link></li>
            </ul>
          </div>

          {/* Social Icons matching the template (circular pink/orange/blue) */}
          <div className="space-y-4 flex flex-col md:items-end">
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-tred-500 flex items-center justify-center hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#3b5998] flex items-center justify-center hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="text-center font-medium text-white/80 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
           <p>© {new Date().getFullYear()} Delhi Public Play School. All rights reserved.</p>
           <div className="flex gap-4">
             <Link to="#" className="hover:text-white">Privacy Policy</Link>
             <Link to="#" className="hover:text-white">Terms</Link>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
