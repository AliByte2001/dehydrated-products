import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import AboutBannerImage from '../assets/About3.jpeg'; 
//  Factory images for later:
// import FactoryImage from '../assets/Factory.jpeg'; 

export default function AboutPage() {
  return (
    <>
      <Header />
      <Navbar />

      {/* Hero/banner Section: Responsive Height and Padding */}
      <section className="w-full h-48 sm:h-64 lg:h-72 xl:h-80 overflow-hidden bg-green-50">
        <img
          // 2. USE THE IMPORTED VARIABLE (AboutBannerImage)
          src={AboutBannerImage} 
          alt="About RICH NUTRA"
          className="w-full h-full object-cover object-center"
        />
      </section>

      {/* Company Details Section: Main Content 
        - Responsive container max-width (for 4K)
        - Responsive padding and text scaling
      */}
      <section className="
        max-w-6xl xl:max-w-7xl 2xl:max-w-8xl 
        mx-auto 
        px-4 sm:px-6 lg:px-8 xl:px-10 
        py-10 sm:py-12 md:py-16 lg:py-20
      ">
        <h1 className="
          text-3xl sm:text-4xl lg:text-5xl xl:text-5xl 
          font-bold text-green-900 
          mb-4 sm:mb-6
        ">
          About RICH NUTRA
        </h1>
        <p className="
          text-base sm:text-lg 
          text-gray-700 leading-relaxed sm:leading-loose
        ">
          {/* RICH NUTRA, a flagship company of Kisan Agro, was founded in **2023** in **Jalgaon, Maharashtra, India**. Focused on Agriculture and Food Processing, we specialize in the manufacturing, export, and supply of high-quality dehydrated products. Our facilities are equipped with **modern dehydration technology** designed to retain natural color, aroma, and nutrition while meeting stringent quality standards for domestic and international markets. */}
Founded in 2023 in Bhusawal, Jalgaon District, Maharashtra, Kisan Agro began its journey as a manufacturer of high-quality dehydrated foods. Situated in one of India’s leading Cavendish G9 banana-producing regions, we harnessed this agricultural strength to launch our first flagship product — Dehydrated Banana Powder — catering to B2B clients across India and overseas.

With a focus on innovation, purity, and sustainability, Kisan Agro has evolved into a trusted partner for manufacturers, exporters, and large-scale food companies seeking reliable and superior dehydrated ingredients. Our advanced dehydration technology and commitment to stringent quality standards ensure every batch meets the highest levels of freshness, nutrition, and consistency.          </p>
        <p className="
          text-base sm:text-lg 
          text-gray-700 leading-relaxed sm:leading-loose
          mt-4
        ">
          {/* With an uncompromising commitment to quality, sustainability, and customer satisfaction, we work closely with farmers, partners, and buyers to deliver consistent value. Our product portfolio spans dehydrated vegetables, fruits, spices and herbs, and selected superfoods—ensuring reliability, safety, and authenticity in every batch. */}
          Expanding our vision beyond the B2B segment, we introduced our consumer brand — Rich Nutra — under the umbrella of Kisan Agro.
Rich Nutra is dedicated to offering premium superfood powders like Ashwagandha, Shatavari, and Banana Powder directly to health-conscious consumers. Our products are available on major e-commerce platforms, including Amazon, as well as on our official website, where customers can experience natural nutrition backed by science and quality.

At Kisan Agro and Rich Nutra, our goal is to bridge the gap between farmers, manufacturers, and consumers, creating a sustainable ecosystem that uplifts rural communities while delivering wholesome nutrition worldwide.
        </p>

        {/* Images row: Grid layout scales from 1 to 2 columns */}
        {/* If you uncomment this section, use the imported FactoryImage variable */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mt-8 sm:mt-12">
          <img
            src={FactoryImage} // Use the imported variable
            alt="Facility"
            className="w-full h-64 lg:h-80 xl:h-96 object-cover rounded-lg shadow-lg transition-transform duration-300 hover:scale-[1.01]"
          />
          <img
            src={FactoryImage} // Use the imported variable
            alt="Processing"
            className="w-full h-64 lg:h-80 xl:h-96 object-cover rounded-lg shadow-lg transition-transform duration-300 hover:scale-[1.01]"
          />
        </div> */}
      </section>

      {/* Vision, Mission, Values Section: Responsive Grid and Padding
        - Ensures cards stack nicely on mobile and spread out on desktop.
      */}
      <section className="bg-gray-50 
        py-10 sm:py-12 md:py-16 lg:py-20"
      >
        <div className="
          max-w-6xl xl:max-w-7xl 2xl:max-w-8xl 
          mx-auto 
          px-4 sm:px-6 lg:px-8 xl:px-10 
          grid grid-cols-1 md:grid-cols-3 
          gap-6 md:gap-8 lg:gap-10
        ">
          
          {/* Vision Card */}
          <div id="vision" className="bg-white rounded-xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-xl sm:text-2xl font-bold text-green-800 mb-3">Our Vision 👁️</h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              To be a globally trusted brand in dehydrated foods by empowering farming ecosystems, advancing processing capabilities, and consistently delivering premium, natural products that enrich everyday nutrition.
            </p>
          </div>

          {/* Mission Card */}
          <div id="mission" className="bg-white rounded-xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-xl sm:text-2xl font-bold text-green-800 mb-3">Our Mission 🎯</h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              To build a sustainable, transparent, and innovation-driven supply chain—from farm to finished goods—while meeting international safety and quality benchmarks and offering dependable service to partners worldwide.
            </p>
          </div>

          {/* Values Card */}
          <div id="values" className="bg-white rounded-xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-xl sm:text-2xl font-bold text-green-800 mb-3">Our Values ✨</h2>
            <ul className="text-gray-700 text-sm sm:text-base space-y-2 list-disc list-inside">
              <li>Integrity and transparency</li>
              <li>Quality and safety first</li>
              <li>Service excellence</li>
              <li>Social responsibility and sustainability</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}