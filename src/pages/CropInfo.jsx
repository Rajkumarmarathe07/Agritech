import { Droplets, Thermometer, Wind, Sprout } from 'lucide-react';
import { mockCrops } from '../services/mockData';

const CropInfo = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-nature-800 mb-4">Crop Information Guide</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Detailed insights into different crops, their seasonal requirements, and expected yields to help you plant smarter.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8">
        {mockCrops.map((crop) => (
          <div key={crop.id} className="bg-white rounded-2xl shadow-md border border-nature-100 overflow-hidden hover:shadow-lg transition-all flex flex-col md:flex-row">
            <div className="md:w-2/5 h-64 md:h-auto relative">
              <img src={crop.image} alt={crop.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-nature-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                {crop.season}
              </div>
            </div>
            
            <div className="p-6 md:w-3/5 flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-nature-800 mb-4 flex items-center gap-2">
                <Sprout className="h-6 w-6 text-nature-500" /> {crop.name}
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Thermometer className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Soil Type</p>
                    <p className="text-sm text-gray-600">{crop.soilType}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Droplets className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Water Requirement</p>
                    <p className="text-sm text-gray-600">{crop.waterReq}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Wind className="h-5 w-5 text-nature-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Expected Yield</p>
                    <p className="text-sm text-gray-600">{crop.yield}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="text-sm font-medium text-gray-700 mb-2">Recommended Fertilizers:</p>
                <div className="flex flex-wrap gap-2">
                  {crop.fertilizers.map((fert, idx) => (
                    <span key={idx} className="bg-nature-50 text-nature-700 px-3 py-1 rounded-full text-xs font-medium border border-nature-200">
                      {fert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CropInfo;
