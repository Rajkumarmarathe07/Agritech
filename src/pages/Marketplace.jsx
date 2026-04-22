import { useState } from 'react';
import { ShoppingBag, Filter, IndianRupee, MapPin, ShoppingCart } from 'lucide-react';
import { mockProducts } from '../services/mockData';

const Marketplace = () => {
  const [budget, setBudget] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [cart, setCart] = useState([]);

  const handleFilter = () => {
    if (!budget) {
      setFilteredProducts(mockProducts);
      return;
    }
    const val = parseInt(budget);
    setFilteredProducts(mockProducts.filter(p => p.price <= val));
  };

  const handleBuyNow = (product) => {
    // Add to cart
    setCart(prev => [...prev, product]);
    alert(`Added ${product.crop} to cart! Total items: ${cart.length + 1}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-nature-800 mb-2">Farmer's Marketplace</h1>
            <p className="text-gray-600">Buy fresh produce directly from trusted farmers.</p>
          </div>
          
          <div className="mt-6 md:mt-0 flex items-center gap-4">
            {/* Cart indicator */}
            <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-200 flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-nature-600" />
              <span className="font-semibold text-nature-700">{cart.length}</span>
            </div>

            <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-200 flex items-center">
              <Filter className="h-5 w-5 text-gray-400 ml-2" />
              <input 
                type="number" 
                placeholder="Budget suggestion (₹) " 
                className="px-3 py-2 outline-none border-none focus:ring-0 w-48 text-gray-700"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
              <button onClick={handleFilter} className="bg-nature-600 hover:bg-nature-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Filter
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all group">
              <div className="h-48 overflow-hidden relative">
                <img src={product.image} alt={product.crop} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md shadow flex items-center gap-1 font-bold text-nature-700">
                  <IndianRupee className="h-4 w-4" /> {product.price}/kg
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{product.crop}</h3>
                <div className="flex items-center text-sm text-gray-500 mb-4 gap-1">
                  <MapPin className="h-4 w-4" /> {product.location}
                </div>
                
                <div className="bg-gray-50 rounded-lg p-3 mb-4 space-y-1">
                  <p className="text-sm flex justify-between"><span className="text-gray-500">Farmer:</span> <span className="font-semibold text-gray-700">{product.farmer}</span></p>
                  <p className="text-sm flex justify-between"><span className="text-gray-500">Available:</span> <span className="font-semibold text-gray-700">{product.quantity}</span></p>
                </div>

                <button 
                  onClick={() => handleBuyNow(product)}
                  className="w-full bg-nature-100 hover:bg-nature-600 text-nature-700 hover:text-white font-bold py-2.5 px-4 rounded-xl transition-colors flex justify-center items-center gap-2"
                >
                  <ShoppingBag className="h-5 w-5" /> Buy Now
                </button>
              </div>
            </div>
          ))}
          
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500">
              <ShoppingBag className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <p className="text-xl font-medium">No products match your budget.</p>
              <button onClick={() => {setBudget(''); setFilteredProducts(mockProducts)}} className="mt-4 text-nature-600 hover:underline">Clear Filter</button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Marketplace;
