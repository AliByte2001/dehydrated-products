import { Link } from "react-router-dom";

import superfoodImg from '../assets/Super_Foods2.jpeg';
import fruitsImg from '../assets/Fruits2.jpeg';
import vegetablesImg from '../assets/Vegetables2.jpeg';
import herbsImg from '../assets/Herbs2.jpeg';

const categories = [
  { 
    name: "Dehydrated Super Food", 
    slug: "superfood",
    img: superfoodImg 
  },
  { 
    name: "Dehydrated Fruits", 
    slug: "fruits",
    img: fruitsImg 
  },
  { 
    name: "Dehydrated Vegetables", 
    slug: "vegetables",
    img: vegetablesImg 
  },
  { 
    name: "Dehydrated Spices & Herbs", 
    slug: "spices-herbs",
    img: herbsImg 
  },
 
];

export default function Products() {
  return (
    <section 
      id="products" 
      className="bg-gray-50 
        /* Responsive Vertical Padding */
        py-12 sm:py-16 lg:py-20 xl:py-24 
        px-4"
    >
      
      {/* Heading: Responsive Font Size */}
      <h2 className="
        text-3xl sm:text-4xl lg:text-5xl xl:text-5xl 
        font-bold text-center 
        mb-8 sm:mb-10 lg:mb-12 
        text-green-900"
      >
        Our Product Categories 
      </h2>
      
      {/* Grid Container: Adjusted max-width and responsive gap */}
      <div className="
        grid 
        grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 
        gap-6 lg:gap-8 xl:gap-10 
        max-w-6xl xl:max-w-7xl 2xl:max-w-8xl 
        mx-auto"
      >
        {categories.map((cat) => (
          <Link 
            key={cat.slug} 
            to={`/category/${cat.slug}`}
            className="
              bg-white shadow-lg rounded-xl overflow-hidden 
              hover:shadow-2xl transition duration-300
              transform hover:scale-[1.03]
              group /* Use group for inner element styling */
            "
          >
            {/* Card Image: Responsive Height */}
            <img 
              src={cat.img} 
              alt={cat.name} 
              className="
                h-56 sm:h-64 lg:h-56 xl:h-64 
                w-full object-cover 
                transition-transform duration-500 group-hover:scale-105" 
            />
            
            {/* Card Content: Responsive Padding and Font Size */}
            <div className="p-4 sm:p-5 text-center">
              <h3 className="
                font-bold 
                text-lg sm:text-xl 
                text-green-800 
                line-clamp-2 /* Prevents long names from breaking layout */"
              >
                {cat.name}
              </h3>
              <p className="
                text-sm sm:text-base 
                text-gray-600 mt-2 
                group-hover:text-green-600 font-medium"
              >
                View Products →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}