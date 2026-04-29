import HeroSection from '../components/HeroSection';
import TemplateGrid from '../components/TemplateGrid';
import Testimonials from '../components/Testimonials';
import BannerSection from '../components/BannerSection';
import CampusGallery from '../components/CampusGallery';

const Home = () => {
  return (
    <div className="bg-tbg overflow-hidden">
      <HeroSection />
      
      <CampusGallery />
      
      {/* 
        This single highly stylistic TemplateGrid replaces FeatureCards 
        and gives the distinctive layout requested by the user 
      */}
      <TemplateGrid />
      
      <BannerSection />
      
      {/* Retained Testimonials as it is essential for trust, 
          but its styling will implicitly use the new tailwind fonts */}
      <Testimonials />
    </div>
  );
};

export default Home;
