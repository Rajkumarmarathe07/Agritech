import { useContext, useEffect, useMemo, useState } from 'react';
import { ShoppingBag, Filter, IndianRupee, MapPin, ShoppingCart, Minus, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { productsAPI } from '../services/api';
import { CartContext } from '../context/CartContext';

const Marketplace = () => {
  const [budget, setBudget] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const {
    cartItems,
    cartCount,
    cartTotal,
    checkingOut,
    addToCart,
    updateQuantity,
    removeFromCart,
    checkout,
  } = useContext(CartContext);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productsAPI.getAll();
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Failed to load marketplace products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!budget) {
      return products;
    }

    const value = Number.parseInt(budget, 10);
    if (Number.isNaN(value)) {
      return products;
    }

    return products.filter((product) => product.price <= value);
  }, [budget, products]);

  const handleBuyNow = (product) => {
    addToCart(product);
    setCheckoutMessage(`${product.crop} added to cart.`);
  };

  const handleCheckout = async () => {
    try {
      const order = await checkout();
      setCheckoutMessage(`Order placed successfully. Order ID: ${order.id}`);
    } catch (err) {
      setError(err.message || 'Failed to place order');
    }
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
              <span className="font-semibold text-nature-700">{cartCount}</span>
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
              <button type="button" className="bg-nature-600 hover:bg-nature-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Filter
              </button>
            </div>
          </div>
        </div>

        {checkoutMessage && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">
            <CheckCircle2 className="h-5 w-5" />
            <span>{checkoutMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && (
            <div className="col-span-full rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-500">
              Loading marketplace products...
            </div>
          )}

          {error && (
            <div className="col-span-full rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}

          {filteredProducts.map(product => (
            <div key={product._id || product.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all group">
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
          
          {!loading && filteredProducts.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500">
              <ShoppingBag className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <p className="text-xl font-medium">No products match your budget.</p>
              <button onClick={() => setBudget('')} className="mt-4 text-nature-600 hover:underline">Clear Filter</button>
            </div>
          )}
        </div>

          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm xl:sticky xl:top-24">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Your Cart</h2>
              <span className="rounded-full bg-nature-100 px-3 py-1 text-sm font-semibold text-nature-700">
                {cartCount} items
              </span>
            </div>

            {cartItems.length === 0 ? (
              <div className="rounded-xl bg-gray-50 p-6 text-center text-gray-500">
                Add products to your cart to place an order.
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.productId} className="rounded-xl border border-gray-100 p-4">
                    <div className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.crop}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-gray-800">{item.crop}</h3>
                            <p className="text-sm text-gray-500">{item.location}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId)}
                            className="text-gray-400 transition-colors hover:text-red-500"
                            aria-label={`Remove ${item.crop}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="mt-2 text-sm font-medium text-nature-700">
                          Rs. {item.price} x {item.quantity}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="rounded-lg border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-50"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="min-w-8 text-center font-semibold text-gray-800">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="rounded-lg border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-50"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>

                          <span className="font-bold text-gray-900">
                            Rs. {item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>Rs. {cartTotal}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>Rs. {cartTotal}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="w-full rounded-xl bg-nature-600 px-4 py-3 font-bold text-white transition-colors hover:bg-nature-700 disabled:bg-gray-400"
                >
                  {checkingOut ? 'Processing Order...' : 'Place Order'}
                </button>
              </div>
            )}
          </aside>
        </div>

      </div>
    </div>
  );
};

export default Marketplace;
