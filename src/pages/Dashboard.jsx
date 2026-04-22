import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Leaf, Droplets, Bug, ShoppingCart, Wrench, Store } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  const features = [
    {
      icon: Leaf,
      title: 'Crop Information',
      description: 'Learn about different crops and best practices',
      link: '/crops',
      color: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      icon: Droplets,
      title: 'Fertilizer Guide',
      description: 'Get smart fertilizer recommendations',
      link: '/fertilizers',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      icon: Bug,
      title: 'Disease Detection',
      description: 'Identify and prevent crop diseases',
      link: '/disease',
      color: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      icon: ShoppingCart,
      title: 'Marketplace',
      description: 'Buy, sell, and trade farm products',
      link: '/marketplace',
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      icon: Wrench,
      title: 'Tools & Equipment',
      description: 'Find farming tools and machinery',
      link: '/tools',
      color: 'bg-pink-100',
      iconColor: 'text-pink-600'
    },
    {
      icon: Store,
      title: 'Dealerships',
      description: 'Connect with local dealers',
      link: '/dealerships',
      color: 'bg-indigo-100',
      iconColor: 'text-indigo-600'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Sprout className="h-10 w-10" />
            <h1 className="text-4xl font-bold">Welcome, {user?.name}! 🌾</h1>
          </div>
          <p className="text-green-100 text-lg">
            Your gateway to smarter farming. Everything you need to grow better, sell better, and earn better.
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <p className="text-gray-600 text-sm font-medium">Account Status</p>
            <p className="text-3xl font-bold text-green-600 mt-2">Active</p>
            <p className="text-green-700 text-sm mt-2">Member since {new Date(user?.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <p className="text-gray-600 text-sm font-medium">Email Address</p>
            <p className="text-lg font-bold text-blue-600 mt-2 break-all">{user?.email}</p>
            <p className="text-blue-700 text-sm mt-2">Verified</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
            <p className="text-gray-600 text-sm font-medium">Profile Settings</p>
            <Link 
              to="/profile" 
              className="text-lg font-bold text-purple-600 mt-2 inline-block hover:text-purple-700 transition"
            >
              View Profile →
            </Link>
            <p className="text-purple-700 text-sm mt-2">Update your information</p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Explore Features</h2>
          <p className="text-gray-600 mb-8">Access all KrishiMitra tools to enhance your farming experience</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-green-500"
                >
                  <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                  <span className="text-green-600 font-medium text-sm mt-4 inline-block group-hover:translate-x-1 transition-transform">
                    Learn More →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
