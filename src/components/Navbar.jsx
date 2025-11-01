import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); 
  const location = useLocation();

  // Close dropdown and mobile menu on route change
  useEffect(() => {
    setShowProductsDropdown(false);
    setIsMenuOpen(false); // Close mobile menu on navigation
  }, [location.pathname]);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/#products", hasDropdown: true },
    { name: "Infrastructure", path: "/infrastructure" },
    { name: "Enquiry", path: "/enquiry" },
    { name: "Contact Us", path: "/contact" },
  ];

  const productCategories = [
    { name: "Dehydrated Vegetables", path: "/category/vegetables" },
    { name: "Dehydrated Fruits", path: "/category/fruits" },
    { name: "Dehydrated Spices & Herbs", path: "/category/spices-herbs" },
    { name: "Dehydrated Super Food", path: "/category/superfood" },
  ];
  
  // Toggle the product dropdown for mobile/tablet devices
  const handleProductToggle = (hasDropdown) => {
    if (hasDropdown) {
      setShowProductsDropdown(prev => !prev);
    }
  };

  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/*
          CRITICAL CHANGE: Removed 'justify-end' from this flex container.
          For mobile/tablet (<lg), we use justify-end for the hamburger button.
          For large screens (>=lg), we disable flex on this div and let the centered menu take over.
        */}
        <div className="flex items-center justify-end lg:justify-center h-14 lg:h-auto">
          
          {/* Mobile Menu Button (Visible on screens < lg) */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-yellow-300"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
            >
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop Menu (Now Centered - 'justify-center' is effective) */}
          <ul className="hidden lg:flex justify-center space-x-6 xl:space-x-8 py-3 text-sm font-medium uppercase w-full">
            {links.map(({ name, path, hasDropdown }) => (
              <li
                key={name}
                className="relative"
                // Hover events for Desktop
                onMouseEnter={() => hasDropdown && setShowProductsDropdown(true)}
                onMouseLeave={() => hasDropdown && setShowProductsDropdown(false)}
              >
                {/* Desktop Link Structure */}
                {hasDropdown ? (
                  <>
                    <Link to="/#products" className="hover:text-yellow-300 transition-colors">
                      Products <span className="text-xs">▼</span>
                    </Link>
                    {showProductsDropdown && (
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white text-gray-800 shadow-xl rounded-md py-2 w-64 z-50 border border-green-200">
                        {productCategories.map((category) => (
                          <Link
                            key={category.path}
                            to={category.path}
                            className="block px-4 py-2 hover:bg-green-100 text-sm normal-case font-normal transition-colors"
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link to={path} className="hover:text-yellow-300 transition-colors">
                    {name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <div 
        className={`lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`} 
        id="mobile-menu"
      >
        <ul className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-base font-normal">
          {links.map(({ name, path, hasDropdown }) => (
            <li key={name} className="relative">
              {hasDropdown ? (
                <>
                  <button 
                    onClick={() => handleProductToggle(hasDropdown)}
                    className="w-full text-left block px-3 py-2 rounded-md hover:bg-green-600 focus:outline-none transition-colors"
                  >
                    Products {showProductsDropdown ? '▲' : '▼'}
                  </button>
                  {showProductsDropdown && (
                    <div className="pl-6 pt-1 pb-1 text-sm bg-green-800/50">
                      {productCategories.map((category) => (
                        <Link
                          key={category.path}
                          to={category.path}
                          className="block px-3 py-2 rounded-md hover:bg-green-600 transition-colors"
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={path}
                  className="block px-3 py-2 rounded-md hover:bg-green-600 transition-colors"
                >
                  {name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}