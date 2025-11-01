import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


// Banners
import vegBanner from '../assets/Vegetables-banner2.mp4';
import fruitBanner from '../assets/Fruits-banner2.mp4';
import herbBanner from '../assets/Herbs-banner2.mp4';
import superfoodBanner from '../assets/SuperFoods-banner2.mp4';

// Vegetable Images
import onionImg from '../assets/ONI1.jpeg';
import pumpkinImg from '../assets/PUM1.jpeg';
import spinachImg from '../assets/SPIN2.jpeg';
import leekImg from '../assets/LEE1.jpeg';

// Fruit Images
import bananaImg from '../assets/Banana Powder.jpeg';

// Spices & Herb Images
import oreganoImg from '../assets/ORE2.jpeg';
import rosemaryImg from '../assets/ROSE1.jpeg';
import chiliImg from '../assets/CHIL1.jpeg';

// Superfood Images
import ashwagandhaImg from '../assets/Ashwagandha.jpeg';
import shatavariImg from '../assets/Shatavari.jpeg';
import moringaImg from '../assets/MO1.jpeg';
import wheatgrassImg from '../assets/WHE1.jpeg';


// Sample product data - ALL PATHS ARE NOW VARIABLES
const productsData = {
 vegetables: {
  bannerType: "video",
  banner: vegBanner,
  products: [
   { id: "onion", name: "Dehydrated Onion", img: onionImg },
   { id: "pumpkin", name: "Dehydrated Pumpkin", img: pumpkinImg },
   { id: "spinach", name: "Dehydrated Spinach", img: spinachImg },
   { id: "leek", name: "Dehydrated Leek", img: leekImg },
   // { id: "carrot", name: "Dehydrated Carrot", img: bananaImg },
  ]
 },
 fruits: {
  bannerType: "video",
  banner: fruitBanner,
  products: [
   { id: "banana", name: "Dehydrated Banana", img: bananaImg }, 
   // { id: "carrot", name: "Dehydrated Carrot", img: bananaImg },
  ]
 },
 "spices-herbs": {
  bannerType: "video",
  banner: herbBanner,
  products: [
   { id: "oregano", name: "Dehydrated Oregano", img: oreganoImg }, 
   { id: "rosemary", name: "Dehydrated Rosemary", img: rosemaryImg }, 
   { id: "chili", name: "Dehydrated Chili", img: chiliImg }, 
  ]
 },
 superfood: {
  bannerType: "video",
  banner: superfoodBanner,
  products: [
   { id: "ashwagandha", name: "Ashwagandha Powder", img: ashwagandhaImg }, 
   { id: "shatavari", name: "Shatavari Powder", img: shatavariImg }, 
   { id: "moringa", name: "Moringa Powder", img: moringaImg }, 
   { id: "wheatgrass", name: "WheatGrass Powder", img: wheatgrassImg }, 
  ]
 },
};

const categoryNames = {
 vegetables: "Dehydrated Vegetables",
 fruits: "Dehydrated Fruits",
 "spices-herbs": "Dehydrated Spices & Herbs",
 superfood: "Dehydrated Super Food",
};

export default function CategoryProducts() {
 const { categorySlug } = useParams();
 const categoryData = productsData[categorySlug];
 const categoryTitle = categoryNames[categorySlug];

 if (!categoryData) {
  return (
   <>
    <Header/>
    <Navbar />
    <div className="min-h-screen flex items-center justify-center">
     <p className="text-xl">Category not found</p>
    </div>
    <Footer />
   </>
  );
 }

 return (
  <>
   <Header />
   <Navbar />
   
   <div className="min-h-screen bg-gray-50">
    
    {/* Banner Section - UNCHANGED as requested */}
    <div className="w-full h-full overflow-hidden relative">
     {categoryData.bannerType === "video" ? (
      <video
       src={categoryData.banner} // This now uses the VITE-processed path
       autoPlay
       loop
       muted
       playsInline
       className="w-full h-full object-cover"
      />
     ) : (
      <img 
       src={categoryData.banner} 
       alt={categoryTitle} 
       className="w-full h-full object-cover"
      />
     )}
    </div>

    {/* Products Grid Section */}
    <section className="py-12 px-4">
     <h2 className="text-3xl font-bold text-center mb-10 text-green-900">
      {categoryTitle}
     </h2>
     
     <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
      {categoryData.products.map((product) => (
       <Link
        key={product.id}
        to={`/product/${categorySlug}/${product.id}`}
        className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition transform hover:scale-105"
       >
        
        <img 
         src={product.img} // This now uses the VITE-processed path
         alt={product.name} 
         className="h-40 sm:h-52 md:h-60 w-full object-contain bg-gray-100" 
        />
        
        <div className="p-3 sm:p-4 text-center">
         <h3 className="font-semibold text-base sm:text-lg">{product.name}</h3>
         <p className="text-xs sm:text-sm text-green-600 mt-2">View Details →</p>
        </div>
       </Link>
      ))}
     </div>
    </section>
   </div>

   <Footer />
  </>
 );
}

