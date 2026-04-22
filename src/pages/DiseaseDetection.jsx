import { useState } from 'react';
import { ShieldAlert, Activity, CheckCircle2 } from 'lucide-react';

const DiseaseDetection = () => {
  const [symptoms, setSymptoms] = useState({
    yellowLeaves: false,
    brownSpots: false,
    wilting: false,
    leafCurling: false
  });
  
  const [diagnosis, setDiagnosis] = useState(null);

  const handlePredict = () => {
    // Very simple dummy logic for demonstration purposes
    if (symptoms.yellowLeaves && symptoms.wilting) {
      setDiagnosis({
        disease: "Fusarium Wilt",
        treatment: "Remove affected plants immediately. Apply soil fungicides and ensure proper drainage.",
        severity: "High"
      });
    } else if (symptoms.brownSpots) {
      setDiagnosis({
        disease: "Early Blight",
        treatment: "Apply copper-based fungicides. Ensure adequate spacing between plants for air circulation.",
        severity: "Medium"
      });
    } else if (symptoms.leafCurling) {
      setDiagnosis({
        disease: "Leaf Curl Virus",
        treatment: "Control whitefly populations. Uproot and burn infected plants. Use resistant varieties.",
        severity: "High"
      });
    } else if (symptoms.yellowLeaves) {
      setDiagnosis({
        disease: "Nitrogen Deficiency",
        treatment: "Apply nitrogen-rich fertilizers like Urea or blood meal. Check soil pH.",
        severity: "Low"
      });
    } else {
      setDiagnosis({
        disease: "No Specific Match",
        treatment: "Please consult an agricultural expert or provide more distinct symptoms.",
        severity: "Unknown"
      });
    }
  };

  const handleCheckboxChange = (e) => {
    setSymptoms({
      ...symptoms,
      [e.target.name]: e.target.checked
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-nature-800 mb-4">Plant Disease Detection</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Select the symptoms you observe on your plants, and our smart system will predict the possible disease along with treatment recommendations.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-nature-100 overflow-hidden max-w-4xl mx-auto flex flex-col md:flex-row">
        
        {/* Input area */}
        <div className="md:w-1/2 p-8 bg-nature-50">
          <h2 className="text-xl font-bold text-nature-800 mb-6 flex items-center gap-2">
            <Activity className="h-6 w-6 text-nature-600" /> Select Symptoms
          </h2>
          
          <div className="space-y-4">
            <label className="flex items-center gap-3 p-3 bg-white rounded-lg border border-nature-200 cursor-pointer shadow-sm hover:border-nature-400 transition-colors">
              <input type="checkbox" name="yellowLeaves" checked={symptoms.yellowLeaves} onChange={handleCheckboxChange} className="w-5 h-5 text-nature-600 rounded focus:ring-nature-500" />
              <span className="text-gray-700 font-medium">Yellow Leaves (Chlorosis)</span>
            </label>
            
            <label className="flex items-center gap-3 p-3 bg-white rounded-lg border border-nature-200 cursor-pointer shadow-sm hover:border-nature-400 transition-colors">
              <input type="checkbox" name="brownSpots" checked={symptoms.brownSpots} onChange={handleCheckboxChange} className="w-5 h-5 text-nature-600 rounded focus:ring-nature-500" />
              <span className="text-gray-700 font-medium">Brown or Black Spots</span>
            </label>

            <label className="flex items-center gap-3 p-3 bg-white rounded-lg border border-nature-200 cursor-pointer shadow-sm hover:border-nature-400 transition-colors">
              <input type="checkbox" name="wilting" checked={symptoms.wilting} onChange={handleCheckboxChange} className="w-5 h-5 text-nature-600 rounded focus:ring-nature-500" />
              <span className="text-gray-700 font-medium">Wilting or Drooping</span>
            </label>

            <label className="flex items-center gap-3 p-3 bg-white rounded-lg border border-nature-200 cursor-pointer shadow-sm hover:border-nature-400 transition-colors">
              <input type="checkbox" name="leafCurling" checked={symptoms.leafCurling} onChange={handleCheckboxChange} className="w-5 h-5 text-nature-600 rounded focus:ring-nature-500" />
              <span className="text-gray-700 font-medium">Leaf Curling / Distorted shape</span>
            </label>
          </div>

          <button onClick={handlePredict} className="mt-8 w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md flex justify-center items-center gap-2">
            <ShieldAlert className="h-5 w-5" /> Predict Disease
          </button>
        </div>

        {/* Results Area */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          {diagnosis ? (
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="h-6 w-6 text-nature-500" />
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide">Diagnosis Result</h3>
              </div>
              <h2 className={`text-3xl font-extrabold mb-4 ${diagnosis.severity === 'High' ? 'text-red-600' : 'text-orange-600'}`}>
                {diagnosis.disease}
              </h2>
              
              <div className="mb-6">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                  diagnosis.severity === 'High' ? 'bg-red-100 text-red-700 border border-red-200' : 
                  diagnosis.severity === 'Medium' ? 'bg-orange-100 text-orange-700 border border-orange-200' : 
                  diagnosis.severity === 'Low' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                  'bg-gray-100 text-gray-700 border border-gray-200'
                }`}>
                  Severity: {diagnosis.severity}
                </span>
              </div>

              <div className="bg-nature-50 border border-nature-200 p-5 rounded-xl">
                <h4 className="font-bold text-nature-800 mb-2">Recommended Treatment:</h4>
                <p className="text-gray-700 leading-relaxed">{diagnosis.treatment}</p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <ShieldAlert className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-500">Awaiting Input</h3>
              <p className="text-gray-400 mt-2">Select the symptoms on the left to receive a rapid diagnosis.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default DiseaseDetection;
