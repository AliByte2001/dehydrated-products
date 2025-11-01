import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
 TruckIcon,
 ArrowsUpDownIcon,
 SparklesIcon,
 ScissorsIcon,
 Squares2X2Icon,
 FireIcon,
 BeakerIcon,
 FunnelIcon,
 ShieldCheckIcon,
 ArchiveBoxIcon,
 HomeModernIcon,
} from "@heroicons/react/24/solid"; // npm i @heroicons/react

import factoryBanner from "../assets/Factory.jpeg";
import factoryLayout from "../assets/Factory2.jpeg";
import dehydrator from "../assets/Frame-58-1-2048x1152.png";


const steps = [
 "Receiving of raw material (fruit & vegetable)",
 "Sorting / grading by size",
 "Washing by (portable water)",
 "Peeling if applicable (done by manually)",
 "Cutting (as per customer requirement)",
 "Dehydration (at optimum temperature with low humidity for specific time)",
 "Pulverization (If Powder Form Required)",
 "Screening / Sieving (As per Customer Specification)",
 "Quality Inspection",
 "Packing (seal packed)",
 "Storage at ambient temperature & dry place",
];

const stepIcons = [
 TruckIcon,
 ArrowsUpDownIcon,
 SparklesIcon,
 ScissorsIcon,
 Squares2X2Icon,
 FireIcon,
 BeakerIcon,
 FunnelIcon,
 ShieldCheckIcon,
 ArchiveBoxIcon,
 HomeModernIcon,
];

export default function InfrastructurePage() {
 return (
  <>
   <Header />
   <Navbar />

   {/* Hero */}
   <section className="w-full h-48 sm:h-56 md:h-72 lg:h-80 overflow-hidden relative">
    <img
     src={factoryBanner}
     alt="Factory Banner"
     className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black opacity-10"></div>
   </section>

   {/* Intro */}
   <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
    <div>
     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-green-900 leading-tight">
      Infrastructure & Facilities
     </h1>
     <p className="text-gray-700 mt-4 sm:mt-6 leading-relaxed text-base lg:text-lg">
      RICH NUTRA’s facility is designed for end-to-end handling of dehydrated fruits, vegetables,
      spices & herbs, and superfoods. From receiving and hygienic pre-processing to controlled
      drying and careful packing, our systems are aligned with quality parameters for safety,
      traceability, and consistency across batches.
     </p>
     <p className="text-gray-700 mt-4 leading-relaxed text-base lg:text-lg">
      Our workflow optimizes product integrity by maintaining the right temperature, humidity,
      and airflow conditions. SOP-driven operations ensure minimal human error and effective
      sanitation at every stage.
     </p>
    </div>

    <div className="rounded-xl overflow-hidden shadow-xl h-64 sm:h-80 lg:h-96">
     <img
      src={factoryLayout}
      alt="Factory Layout Diagram"
      className="w-full h-full object-cover"
     />
    </div>
   </section>

   {/* Advanced Dehydration */}
   <section className="bg-gray-50 py-12 md:py-16 lg:py-20">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
     <div className="order-2 md:order-1 rounded-xl overflow-hidden shadow-xl h-64 sm:h-80 lg:h-96">
      <img
       src={dehydrator}
       alt="Heat Pump Food Dehydrator"
       className="w-full h-full object-cover"
      />
     </div>

     <div className="order-1 md:order-2">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-green-900 leading-tight">
       Advanced Dehydration Technology
      </h2>
      <p className="text-gray-700 mt-4 sm:mt-6 leading-relaxed text-base lg:text-lg">
       Our Heat Pump Dehydrators provide highly efficient, low-temperature drying with
       controlled humidity—preserving natural color, aroma, and essential nutrients. The closed-loop
       system ensures superior energy efficiency and consistent quality across different product types.
      </p>
      <ul className="mt-4 space-y-2 text-gray-700 list-disc list-inside pl-4 text-base lg:text-lg">
       <li className="text-green-800">
        <span className="text-gray-700">Gentle drying curve with precise temperature control</span>
       </li>
       <li className="text-green-800">
        <span className="text-gray-700">Low humidity management for uniform dehydration</span>
       </li>
       <li className="text-green-800">
        <span className="text-gray-700">Energy-efficient, environment-friendly operation</span>
       </li>
       <li className="text-green-800">
        <span className="text-gray-700">Batch consistency with reliable air circulation</span>
       </li>
      </ul>
     </div>
    </div>
   </section>

   {/* Process Flow / Timeline – compact, bold inline labels, no "Process Step" */}
   <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-10 lg:py-12">
    <h3 className="text-2xl sm:text-3xl font-extrabold text-green-900 text-center mb-5 sm:mb-6">
     Our Quality Dehydration Process Flow
    </h3>

    <div className="relative">
     {/* Ultra-slim vertical line */}
     <div className="absolute left-3.5 sm:left-4 top-0 bottom-0 w-px bg-emerald-200 rounded-full md:left-1/2 md:-translate-x-1/2" />

     <div className="space-y-4 sm:space-y-5 md:space-y-5">
      {steps.map((label, idx) => {
       const Icon = stepIcons[idx % stepIcons.length];
       const leftSide = idx % 2 === 0;

       return (
        <div
         key={idx}
         className="relative ml-8 sm:ml-10 md:ml-0 md:grid md:grid-cols-2 md:gap-5 items-center"
        >
         {/* Smaller marker */}
         <div
          className="absolute -left-4 sm:-left-5 md:left-1/2 md:-translate-x-1/2 h-3 w-3 rounded-full ring-4 ring-emerald-100 z-10"
          style={{
           boxShadow: "0 2px 6px rgba(0,0,0,0.10)",
           backgroundColor: "#059669", // emerald-600
          }}
         />

         {/* Uniform dark container for all steps */}
         <div
          className={`
           rounded-lg shadow-md p-2.5 sm:p-3 bg-emerald-900/95 border border-emerald-800
           transition duration-150 hover:shadow-lg hover:border-emerald-700
           ${leftSide ? "md:pr-6" : "md:col-start-2 md:pl-6"}
          `}
         >
          <div className="flex items-start gap-2">
           {/* Compact icon chip */}
           <div className="flex-none h-7 w-7 rounded-md flex items-center justify-center text-white bg-emerald-600 shadow-sm">
            <Icon className="h-4 w-4" />
           </div>

           {/* Inline number + bold label */}
           <div className="flex-1">
            <div className="flex items-center gap-2">
             <span className="text-emerald-300 font-semibold text-[12px]">
              {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
             </span>
             <span className="h-1 w-1 rounded-full bg-emerald-400/80" />
             <p className="text-emerald-50 text-[13px] sm:text-sm font-semibold leading-snug">
              {label}
             </p>
            </div>
           </div>
          </div>
         </div>

         {/* Spacer for alternating grid height */}
         <div className="hidden md:block" />
        </div>
       );
      })}
     </div>
    </div>
   </section>

   <Footer />
  </>
 );
}