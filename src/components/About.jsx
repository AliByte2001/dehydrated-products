import { Link } from "react-router-dom";

// Standard Heroicons for a cleaner look
const IconVision = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.433 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const IconMission = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconValues = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.001 6.001 0 00-4.04-5.463M12 12.75v5.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a6.001 6.001 0 004.04 5.463M12 12.75a6.001 6.001 0 01-4.04-5.463M12 12.75a6.001 6.001 0 014.04-5.463M4.053 10.274a9.123 9.123 0 00-.81 1.726c-.4 1.344-.6 2.766-.6 4.204a9.123 9.123 0 001.442 5.093l.36.273M19.947 10.274a9.123 9.123 0 01.81 1.726c.4 1.344.6 2.766.6 4.204a9.123 9.123 0 01-1.442 5.093l-.36.273M15 6a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);


export default function About() {
  return (
    <section id="aboutus" className="bg-white">
      {/* Container: Adjusted max-width for 4K and responsive padding */}
      <div className="
        max-w-6xl xl:max-w-7xl 2xl:max-w-8xl 
        mx-auto 
        px-4 sm:px-6 lg:px-8 xl:px-10 
        py-10 sm:py-12 md:py-16 lg:py-20 
      ">
        
        {/* Heading: Responsive Font Size and Green Accent */}
        <h2 className="
          text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
          font-extrabold mb-4 sm:mb-6 text-center text-gray-900
        ">
          Welcome To <span className="text-green-700">RICH NUTRA</span>
        </h2>

        {/* Intro paragraph: Focused Text Block */}
        <p className="
          text-base sm:text-lg 
          text-gray-700 leading-relaxed 
          max-w-3xl mx-auto text-center 
          mt-4
        ">
          Welcome to Kisan Agro, the proud manufacturer behind the trusted brand <strong>Rich Nutra</strong>. We specialize in premium-quality dehydrated foods & dehydrated superfood powders, including Ashwagandha, Shatavari, and Banana powder. Our products are carefully processed to retain their <strong>natural goodness</strong> and provide you with <strong>pure</strong> , <strong>healthy</strong>, and nutrient-rich supplements. Explore our range of natural powders crafted to support your wellness journey. Whether you need <strong>bulk supplies</strong> for your business or branded products for retail, Rich Nutra offers unmatched quality and consistency. Discover the power of nature with Rich Nutra — your source for authentic, reliable superfood powders.
        </p>

        {/* Continue reading link */}
        <div className="text-center mt-6 sm:mt-8">
          <Link
            to="/about"
            className="
              inline-flex items-center bg-green-600 text-white 
              px-6 py-2 sm:px-8 sm:py-3 
              rounded-full hover:bg-green-700 
              text-sm sm:text-base font-semibold 
              transition-colors duration-200 shadow-lg hover:shadow-xl
            "
          >
            Learn More About Us
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
      
      {/* Cards: Vision, Mission, Values. Section with a subtle background for visual separation. */}
      <div className="bg-green-50 py-12 md:py-16">
        <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <h3 className="text-2xl font-bold text-green-900 text-center mb-10">Our Guiding Principles</h3>
          <div className="
            grid 
            grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
            gap-6 md:gap-8 lg:gap-10 
          ">
            
            {/* Vision Card */}
            <Link
              to="/about#vision"
              className="group bg-white border-b-4 border-green-300 rounded-xl p-6 md:p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.03]"
            >
              <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-700 ring-4 ring-green-200">
                <IconVision className="h-7 w-7 stroke-[2.5]" />
              </div>
              <h5 className="text-xl font-bold text-gray-900">Our Vision</h5>
              <p className="text-gray-600 mt-2 text-sm sm:text-base leading-relaxed">
                To partner with farmers and customers in realizing the highest quality dehydrated foods globally.
              </p>
              <span className="inline-block mt-3 text-green-700 group-hover:text-green-800 font-semibold text-sm">
                View Details →
              </span>
            </Link>

            {/* Mission Card */}
            <Link
              to="/about#mission"
              className="group bg-white border-b-4 border-green-300 rounded-xl p-6 md:p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.03]"
            >
              <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-700 ring-4 ring-green-200">
                <IconMission className="h-7 w-7 stroke-[2.5]" />
              </div>
              <h5 className="text-xl font-bold text-gray-900">Our Mission</h5>
              <p className="text-gray-600 mt-2 text-sm sm:text-base leading-relaxed">
                To grow as a sustainable agricultural and food products provider and a globally trusted partner.
              </p>
              <span className="inline-block mt-3 text-green-700 group-hover:text-green-800 font-semibold text-sm">
                View Details →
              </span>
            </Link>

            {/* Values Card */}
            <Link
              to="/about#values"
              className="group bg-white border-b-4 border-green-300 rounded-xl p-6 md:p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.03]"
            >
              <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-700 ring-4 ring-green-200">
                <IconValues className="h-7 w-7 stroke-[2.5]" />
              </div>
              <h5 className="text-xl font-bold text-gray-900">Our Values</h5>
              <p className="text-gray-600 mt-2 text-sm sm:text-base leading-relaxed">
                Integrity, transparency, service excellence, and strong social responsibility to our communities.
              </p>
              <span className="inline-block mt-3 text-green-700 group-hover:text-green-800 font-semibold text-sm">
                View Details →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}