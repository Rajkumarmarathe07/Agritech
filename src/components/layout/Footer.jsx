import { Sprout, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-nature-900 text-nature-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Sprout className="h-8 w-8 text-nature-300" />
              <span className="font-bold text-2xl tracking-tight">KrishiMitra</span>
            </div>
            <p className="text-nature-200 text-sm mb-4">
              Empowering farmers with smart agriculture insights, disease detection, and direct market access.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white border-b border-nature-700 pb-2">Quick Links</h3>
            <ul className="space-y-2 text-sm text-nature-200">
              <li><Link to="/crops" className="hover:text-nature-300 transition-colors">Crop Intelligence</Link></li>
              <li><Link to="/fertilizers" className="hover:text-nature-300 transition-colors">Fertilizer Guide</Link></li>
              <li><Link to="/disease" className="hover:text-nature-300 transition-colors">Disease Detection</Link></li>
              <li><Link to="/marketplace" className="hover:text-nature-300 transition-colors">Farmers Marketplace</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white border-b border-nature-700 pb-2">Resources</h3>
            <ul className="space-y-2 text-sm text-nature-200">
              <li><Link to="/tools" className="hover:text-nature-300 transition-colors">Farming Equipment</Link></li>
              <li><Link to="/dealerships" className="hover:text-nature-300 transition-colors">Equipment Dealers</Link></li>
              <li><a href="#" className="hover:text-nature-300 transition-colors">Weather Forecast</a></li>
              <li><a href="#" className="hover:text-nature-300 transition-colors">Government Schemes</a></li>
              <li><a href="#" className="hover:text-nature-300 transition-colors">Expert Advice</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white border-b border-nature-700 pb-2">Contact Us</h3>
            <ul className="space-y-3 text-sm text-nature-200">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-nature-400 shrink-0" />
                <span>Krishi Bhawan, Agri Tech Park, New Delhi, India 110001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-nature-400 shrink-0" />
                <span>+91 1800 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-nature-400 shrink-0" />
                <span>support@krishimitra.in</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-nature-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-nature-400">
          <p>&copy; {new Date().getFullYear()} KrishiMitra Platform. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
