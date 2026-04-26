import { useEffect, useState } from 'react';
import { Beaker, Search, Info, Sprout } from 'lucide-react';
import { cropsAPI, fertilizersAPI } from '../services/api';

const FertilizerRecommendation = () => {
  const [crops, setCrops] = useState([]);
  const [formData, setFormData] = useState({ n: '', p: '', k: '', ph: '', crop: '' });
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCrops = async () => {
      try {
        const data = await cropsAPI.getAll();
        setCrops(data);
      } catch (err) {
        setError(err.message || 'Failed to load crop list');
      } finally {
        setLoading(false);
      }
    };

    loadCrops();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const recs = await fertilizersAPI.getRecommendations(formData);
      setRecommendation(recs);
    } catch (err) {
      setError(err.message || 'Failed to get fertilizer recommendations');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-nature-800 mb-4">Smart Fertilizer Guide</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Enter your soil tests and crop details to get precise fertilizer recommendations that boost yield without hurting the earth.
        </p>
      </div>

      {error && <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Form */}
        <div className="lg:col-span-5 bg-white p-8 rounded-2xl shadow-md border border-nature-100">
          <h2 className="text-xl font-bold text-nature-800 mb-6 flex items-center gap-2">
            <Beaker className="h-6 w-6 text-nature-500" /> Soil Parameters
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nitrogen (N)</label>
                <input required type="number" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-nature-500 focus:border-nature-500 px-3 py-2 border bg-gray-50" placeholder="e.g. 50" 
                  value={formData.n} onChange={(e) => setFormData({...formData, n: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phosphorus (P)</label>
                <input required type="number" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-nature-500 focus:border-nature-500 px-3 py-2 border bg-gray-50" placeholder="e.g. 20"
                  value={formData.p} onChange={(e) => setFormData({...formData, p: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Potassium (K)</label>
                <input required type="number" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-nature-500 focus:border-nature-500 px-3 py-2 border bg-gray-50" placeholder="e.g. 30"
                  value={formData.k} onChange={(e) => setFormData({...formData, k: e.target.value})} />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Soil pH Level</label>
              <input required type="number" step="0.1" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-nature-500 focus:border-nature-500 px-3 py-2 border bg-gray-50" placeholder="e.g. 6.5"
                value={formData.ph} onChange={(e) => setFormData({...formData, ph: e.target.value})} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Crop</label>
              <select required className="w-full border-gray-300 rounded-md shadow-sm focus:ring-nature-500 focus:border-nature-500 px-3 py-2 border bg-gray-50"
                value={formData.crop} onChange={(e) => setFormData({...formData, crop: e.target.value})}>
                <option value="">Select a crop...</option>
                {crops.map(c => (
                  <option key={c._id || c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <button type="submit" disabled={loading || submitting} className="w-full bg-nature-600 hover:bg-nature-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md flex justify-center items-center gap-2">
              <Search className="h-5 w-5" /> {submitting ? 'Analyzing...' : 'Analyze & Recommend'}
            </button>
          </form>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-7">
          {recommendation ? (
            <div className="bg-nature-50 p-8 rounded-2xl shadow-inner border border-nature-200 h-full">
              <h2 className="text-2xl font-bold text-nature-800 mb-6">Recommended Fertilizers:</h2>
              <div className="grid gap-4">
                {recommendation.map((fert, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-xl border border-nature-200 shadow-sm flex items-start gap-4">
                    <div className="bg-nature-100 p-3 rounded-lg text-nature-600 font-bold text-xl border border-nature-200">
                      {fert.type === 'Chemical' ? '🧪' : '🌱'}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{fert.name} <span className="text-sm font-medium text-nature-600 ml-2">({fert.type})</span></h3>
                      <p className="text-sm text-gray-600 mt-1">Composition: N: <span className="font-semibold">{fert.n}%</span> | P: <span className="font-semibold">{fert.p}%</span> | K: <span className="font-semibold">{fert.k}%</span></p>
                      <p className="text-sm text-gray-500 mt-2">Optimal for {fert.bestFor.join(', ')}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-blue-50 p-4 border border-blue-100 rounded-xl flex gap-3 text-blue-800">
                <Info className="h-6 w-6 shrink-0" />
                <p className="text-sm">Note: These recommendations are based on standard ratios. Please consult a local agricultural extension officer for highly specific regional amendments.</p>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 p-8 rounded-2xl shadow-inner border border-gray-200 h-full flex flex-col items-center justify-center text-center">
              <Sprout className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-medium text-gray-500">Waiting for data</h3>
              <p className="text-gray-400 mt-2 max-w-sm">Fill in your soil parameters directly into our system to receive highly tailored fertilizer insights.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FertilizerRecommendation;
