import { useNavigate } from "react-router-dom";
import factoryImage from '../assets/Factory.jpeg';

export default function Infrastructure() {
 const navigate = useNavigate();

 return (
  <section id="infrastructure" className="bg-white">
   {/* Container: Adjusted max-width for 4K and responsive padding */}
   <div className="
    max-w-6xl xl:max-w-7xl 2xl:max-w-8xl 
    mx-auto 
    px-4 sm:px-6 lg:px-8 xl:px-10 
    py-10 sm:py-16 lg:py-20 xl:py-24 
    
    /* Grid Layout: Stacked on mobile, 2-column from medium up */
    grid grid-cols-1 md:grid-cols-2 
    gap-8 lg:gap-12 xl:gap-16 
    items-center
   ">
    
    {/* Left: Image (clickable) */}
    <div
     className="relative rounded-xl overflow-hidden shadow-xl cursor-pointer group"
     onClick={() => navigate("/infrastructure")}
    >
     <img
      src={factoryImage}
      alt="Infrastructure & Facilities"
      className="
       w-full 
       h-64 sm:h-72 md:h-80 lg:h-96 xl:h-112 2xl:h-128 /* Scaled height for large screens */
       object-cover 
       transition-transform duration-500 group-hover:scale-105
      "
     />
     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
     <div className="absolute bottom-4 left-4 text-white font-semibold text-lg sm:text-xl lg:text-2xl">
      Infrastructure & Facilities
     </div>
    </div>

    {/* Right: Text + Learn more */}
    <div>
     {/* Heading: Responsive Font Size */}
     <h2 className="
      text-3xl sm:text-4xl lg:text-5xl xl:text-5xl 
      font-bold text-green-900 mb-3 sm:mb-4
     ">
      Infrastructure & Facilities
     </h2>
     
     {/* Paragraph: Responsive Font Size */}
     <p className="
      text-base sm:text-lg 
      text-gray-700 mt-3 sm:mt-4 
      leading-relaxed
     ">
      Our state-of-the-art processing facility is built around efficiency, hygiene, and consistency—equipped with modern dehydration systems, hygienic handling arrangements, and a streamlined material flow to deliver safe, high-quality dehydrated products.
     </p>

     <button
      onClick={() => navigate("/infrastructure")}
      className="
       mt-6 sm:mt-8 inline-block 
       bg-green-600 text-white 
       px-8 py-3 
       rounded-lg 
       hover:bg-green-700 transition-colors duration-200
       text-sm sm:text-base font-medium
      "
     >
      Learn More About Our Facility →
     </button>
    </div>
   </div>
  </section>
 );
}