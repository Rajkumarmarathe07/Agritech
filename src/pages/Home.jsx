import { Link } from 'react-router-dom';
import { Leaf, Search, Activity, ShoppingCart } from 'lucide-react';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div 
        className="relative bg-nature-900 text-white overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Agriculture Field" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nature-900 via-nature-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Smart Farming for a <span className="text-nature-300">Greener</span> Future
          </h1>
          <p className="mt-4 text-xl text-nature-100 max-w-3xl mb-10">
            Empowering farmers with advanced crop intelligence, accurate disease detection, smart fertilizer recommendations, and direct market access.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/marketplace" className="bg-white text-nature-800 hover:bg-nature-50 px-8 py-3 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              Marketplace
            </Link>
            <Link to="/fertilizers" className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-full font-medium text-lg transition-all">
              Fertilizer Guide
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-nature-800">Everything you need to grow better</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            KrishiMitra provides end-to-end digital solutions for modern farming. From sowing to selling, we stand by the farmer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-nature-100 group">
            <div className="bg-nature-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-nature-500 transition-colors">
              <Leaf className="h-7 w-7 text-nature-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-nature-800 mb-3">Crop Information</h3>
            <p className="text-gray-600">Access comprehensive data regarding soil requirements, seasonal crops, and expected yields.</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-nature-100 group">
            <div className="bg-nature-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-nature-500 transition-colors">
              <Search className="h-7 w-7 text-nature-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-nature-800 mb-3">Fertilizer Insights</h3>
            <p className="text-gray-600">Enter soil NPK values and get smart recommendations on what fertilizers to use and how much.</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-nature-100 group">
            <div className="bg-nature-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-nature-500 transition-colors">
              <Activity className="h-7 w-7 text-nature-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-nature-800 mb-3">Disease Detection</h3>
            <p className="text-gray-600">Input leaf symptoms and rapidly diagnose potential plant diseases along with their immediate treatments.</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-nature-100 group">
            <div className="bg-nature-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-nature-500 transition-colors">
              <ShoppingCart className="h-7 w-7 text-nature-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-nature-800 mb-3">Direct Market</h3>
            <p className="text-gray-600">Bypass middlemen. Connect directly with buyers and find the best organic produce near you.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
