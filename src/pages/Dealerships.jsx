import { useState } from 'react';
import { MapPin, Phone, Mail, Star, ArrowLeft } from 'lucide-react';
import { mockDealerships } from '../services/mockData';

const Dealerships = () => {
  const [selectedTool, setSelectedTool] = useState('All');

  const tools = ['All', 'Tractor', 'Harvester', 'Sprayer', 'Plough', 'Seed Drill'];

  const filteredDealerships = selectedTool === 'All'
    ? mockDealerships
    : mockDealerships.filter(dealer => dealer.tools.includes(selectedTool));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-nature-600 hover:text-nature-700 mb-4"
        >
          <ArrowLeft size={20} />
          Back to Equipment
        </button>

        <h1 className="text-3xl md:text-4xl font-extrabold text-nature-800 mb-4">Authorized Dealerships</h1>
        <p className="text-gray-600 text-lg">Find certified dealers and distributors for agricultural equipment near you.</p>
      </div>

      {/* Filter */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h3 className="font-semibold text-gray-800 mb-3">Filter by Equipment:</h3>
        <div className="flex flex-wrap gap-2">
          {tools.map(tool => (
            <button
              key={tool}
              onClick={() => setSelectedTool(tool)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedTool === tool
                  ? 'bg-nature-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tool}
            </button>
          ))}
        </div>
      </div>

      {/* Dealerships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredDealerships.map(dealer => (
          <div key={dealer.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <div className="h-48 overflow-hidden relative">
              <img
                src={dealer.image}
                alt={dealer.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-gray-900/60 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="font-semibold text-gray-800">{dealer.rating}</span>
              </div>
              <h2 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                {dealer.name}
              </h2>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <span className="inline-block bg-nature-100 text-nature-800 px-3 py-1 rounded-full text-sm font-medium">
                  {dealer.type}
                </span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin className="h-5 w-5 text-nature-600" />
                  <span>{dealer.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone className="h-5 w-5 text-nature-600" />
                  <span>{dealer.contact}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="h-5 w-5 text-nature-600" />
                  <span>{dealer.email}</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-2">Specializes in:</h4>
                <div className="flex flex-wrap gap-2">
                  {dealer.tools.map(tool => (
                    <span
                      key={tool}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDealerships.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <MapPin className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No dealerships found</h3>
          <p className="text-gray-500">Try selecting a different equipment type.</p>
        </div>
      )}
    </div>
  );
};

export default Dealerships;