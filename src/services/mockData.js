export const mockCrops = [
  { 
    id: 1, 
    name: "Rice", 
    season: "Kharif", 
    soilType: "Clay, Loam", 
    waterReq: "High", 
    fertilizers: ["Urea", "DAP"], 
    yield: "3-4 tons/hectare", 
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80"
  },
  { 
    id: 2, 
    name: "Wheat", 
    season: "Rabi", 
    soilType: "Loam, Clay Loam", 
    waterReq: "Medium", 
    fertilizers: ["Urea", "NPK", "Vermicompost"], 
    yield: "2.5-3.5 tons/hectare", 
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=500&q=80" 
  },
  { 
    id: 3, 
    name: "Onion", 
    season: "Kharif", 
    soilType: "Black, Alluvial", 
    waterReq: "Low to Medium", 
    fertilizers: ["DAP", "Urea"], 
    yield: "1.5-2 tons/hectare", 
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 4, 
    name: "Tomato", 
    season: "Rabi, Zaid", 
    soilType: "Sandy Loam", 
    waterReq: "Medium", 
    fertilizers: ["NPK", "Organic Compost"], 
    yield: "20-25 tons/hectare", 
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80" 
  }
];

export const mockFertilizers = [
  { id: 1, name: "Urea", n: 46, p: 0, k: 0, bestFor: ["Rice", "Wheat"], type: "Chemical" },
  { id: 2, name: "DAP", n: 18, p: 46, k: 0, bestFor: ["Wheat", "Cotton"], type: "Chemical" },
  { id: 3, name: "MOP (Potash)", n: 0, p: 0, k: 60, bestFor: ["Potato", "Sugarcane"], type: "Chemical" },
  { id: 4, name: "Vermicompost", n: 1.5, p: 1, k: 1, bestFor: ["Tomato", "Vegetables"], type: "Organic" }
];

export const mockProducts = [
  { id: 1, crop: "Organic Tomatoes", price: 40, quantity: "100 kg", farmer: "Ramesh Singh", location: "Pune", image: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?auto=format&fit=crop&w=500&q=80" },
  { id: 2, crop: "Premium Basmati Rice", price: 85, quantity: "500 kg", farmer: "Suresh Patil", location: "Karnal", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80" },
  { id: 3, crop: "Desi Wheat", price: 30, quantity: "1000 kg", farmer: "Amit Kumar", location: "Ludhiana", image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=500&q=80" },

  { id: 5, crop: "Fresh Onions", price: 25, quantity: "50 kg", farmer: "Priya Sharma", location: "Nasik", image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80" },
  { id: 6, crop: "Organic Carrots", price: 35, quantity: "75 kg", farmer: "Rajesh Patel", location: "Jaipur", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80" },
  { id: 7, crop: "Fresh Potatoes", price: 20, quantity: "100 kg", farmer: "Naveen Kumar", location: "Pune", image: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Patates.jpg"},
  { id: 8, crop: "Organic Apples", price: 60, quantity: "30 kg", farmer: "Sunita Devi", location: "Shimla", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80" },
  { id: 9, crop: "Fresh Spinach", price: 30, quantity: "40 kg", farmer: "Mahesh Verma", location: "Delhi", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80" },
  { id: 10, crop: "Broccoli", price: 45, quantity: "55 kg", farmer: "Sandhya Rao", location: "Pune", image: "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=800&q=80" }
];

export const mockDealerships = [
  {
    id: 1,
    name: "AgriTech Solutions",
    type: "Equipment Distributor",
    location: "Mumbai, Maharashtra",
    contact: "+91-9876543210",
    email: "contact@agritech.in",
    tools: ["Tractor", "Harvester", "Sprayer"],
    rating: 4.8,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdisPy-cGEk_myB0n81DBHclj5CfcsGZi7jeApYoI7U61m1uzm_SQtV4W3l9sv://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "FarmEquip India",
    type: "Agricultural Machinery",
    location: "Delhi, NCR",
    contact: "+91-8765432109",
    email: "sales@farmequip.in",
    tools: ["Plough", "Seed Drill", "Tractor"],
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Green Valley Distributors",
    type: "Farm Equipment & Parts",
    location: "Pune, Maharashtra",
    contact: "+91-7654321098",
    email: "info@greenvalley.in",
    tools: ["Sprayer", "Harvester", "Seed Drill"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=800&q=80"
  }
];

export const mockTools = [
  {
    id: 1,
    name: "Tractor",
    description: "Heavy-duty tractor for ploughing.",
    image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQxXBKIo6lKix_PdyjnozeWQhrYX3yNprPzUe3MZhhxndY6_0tyIp7IlT3uP69I"
  },
  {
    id: 2,
    name: "Plough",
    description: "Essential tool for soil preparation.",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Seed Drill",
    description: "Ensures uniform sowing.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Sprayer",
    description: "Professional grade sprayer.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzpyud8g8COnrMZKtDiJotNwyA2QBTCs2VWlfaWbi_Ul6wFUBbhXfPAC84BiFs"
  },
  {
    id: 5,
    name: "Harvester",
    description: "Efficient harvesting machine.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80"
  }
];