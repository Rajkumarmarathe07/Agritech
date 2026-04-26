import { useEffect, useState } from 'react';
import { Wrench, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toolsAPI } from '../services/api';

const ToolsEquipment = () => {
  const navigate = useNavigate();
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadTools = async () => {
      try {
        const data = await toolsAPI.getAll();
        setTools(data);
      } catch (err) {
        setError(err.message || 'Failed to load tools');
      } finally {
        setLoading(false);
      }
    };

    loadTools();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <div className="flex justify-center mb-4">
          <div className="bg-nature-100 p-4 rounded-full">
            <Wrench className="h-10 w-10 text-nature-600" />
          </div>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-nature-800 mb-4">Modern Farming Equipment</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Explore essential agricultural machinery that increases efficiency and reduces labor costs.
        </p>
      </div>

      {error && <div className="mb-8 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
      {loading && <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-500">Loading equipment...</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map(tool => (
          <div key={tool._id || tool.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group flex flex-col h-full">
            <div className="h-56 overflow-hidden relative">
              <img 
                src={tool.image} 
                alt={tool.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-gray-900/60 to-transparent"></div>
              <h2 className="absolute bottom-4 left-4 text-2xl font-bold text-white flex items-center gap-2">
                <Settings className="h-5 w-5 text-nature-300" /> {tool.name}
              </h2>
            </div>
            
            <div className="p-6 flex-grow flex flex-col justify-between">
              <p className="text-gray-600 leading-relaxed mb-6">
                {tool.description}
              </p>
              
              <button
                onClick={() => navigate('/dealerships')}
                className="w-full bg-nature-50 hover:bg-nature-100 text-nature-700 font-semibold py-3 px-4 rounded-xl transition-colors border border-nature-200"
              >
                View Dealerships
              </button>
            </div>
          </div>
        ))}
      </div>

      {!loading && !error && tools.length === 0 && (
        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-500">
          No equipment is available right now.
        </div>
      )}
    </div>
  );
};

export default ToolsEquipment;
