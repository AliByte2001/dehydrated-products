// working final
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Simple Icon Components
const IconLocation = (props) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const IconPhone = (props) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const IconMail = (props) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export default function ContactPage() {
  return (
    <>
      <Header />
      <Navbar />

      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-green-900 text-center mb-10 sm:mb-12">
            Get in Touch
          </h1>

          {/* Contact info grid: Responsive 1, 2, or 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8">
            
            {/* Address */}
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 flex flex-col items-center text-center transition hover:shadow-xl">
              <IconLocation className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-2">Factory Address</h3>
              <p className="text-gray-700 leading-relaxed">
                 F-49, MIDC,Bhusawal,Dist:Jalgaon,Pin-425311, Maharashtra, India
              </p>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 flex flex-col items-center text-center transition hover:shadow-xl">
              <IconPhone className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-2">Contact Number</h3>
             <div className="text-gray-900">
  <span className="block">Phone:</span>
  <a
    href="tel:+919370110092"
    className="block text-green-700 hover:text-green-800 font-semibold transition hover:underline"
  >
    +91-9370110092
  </a>
  <a
    href="tel:+919405055192"
    className="block text-green-700 hover:text-green-800 font-semibold transition hover:underline"
  >
    +91-9405055192
  </a>
</div>

              {/* <p className="text-gray-700">
                Phone: <a href="tel:9370110092" className="text-green-700 hover:text-green-800 font-semibold transition hover:underline">+91-9370110092  <br />  +91-9405055192
                 
                </a>
              </p> */}
            </div>

            {/* Email & Website */}
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 flex flex-col items-center text-center transition hover:shadow-xl">
              <IconMail className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-2">Email & Website</h3>
             
             <span className="text-gray-900">
  Email:
  {" "}
  <a
    href="mailto:richnutra@gmail.com"
    className="text-green-700 hover:text-green-800 transition hover:underline"
  >
    richnutra@gmail.com
  </a>
  {" "}
  <span className="text-gray-400">•</span>
  {" "}
  <a
    href="mailto:kisanagro2023@gmail.com"
    className="text-green-700 hover:text-green-800 transition hover:underline"
  >
    kisanagro2023@gmail.com
  </a>
</span>

              {/* <p className="text-gray-700">
                Email: <a href="richnutra@gmail.com" className="text-green-700 hover:text-green-800 transition hover:underline">richnutra@gmail.com   <br /> kisanagro2023@gmail.com</a>
              </p> */}
              {/* <p className="text-gray-700 mt-1">
                Website: <a href="https://www.yourwebsite.com" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:text-green-800 transition hover:underline">www.yourwebsite.com</a>
              </p> */}
            </div>
          </div>

          {/* Map Section - Updated with new SRC */}
          <div className="mt-10 sm:mt-16 rounded-xl overflow-hidden shadow-2xl relative">
            <h2 className="sr-only">Our Location on Map</h2>
            <div className="w-full" style={{ height: '400px' }}>
              <iframe
                title="Kisan Agro Location"
                // The new map source from the user's request
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3370.555374129206!2d75.8054307!3d21.009269!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd9a50b3c00fecf%3A0x60c8359d20b738c1!2sKisan%20Agro!5e1!3m2!1sen!2sin!4v1761737817170!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}