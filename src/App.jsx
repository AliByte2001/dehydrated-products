//working 
// import Header from "./components/Header";
// import Navbar from "./components/Navbar";
// import Carousel from "./components/Carousel";
// import About from "./components/About";
// import Products from "./components/Products";
// import Infrastructure from "./components/Infrastructure";
// import Footer from "./components/Footer";
// import WhatsAppButton from "./components/whatsapp_button";

// export default function App() {
//   return (
//     <div className="font-sans">
//       <Header />
//       <Navbar />
//       <Carousel />
//       <About />
//       <Products />
//       <Infrastructure />
//       <Footer />
//       <WhatsAppButton />
//     </div>
//   );
// }


// latest working date 25/10/25
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Header from "./components/Header";
// import Navbar from "./components/Navbar";
// import Carousel from "./components/Carousel";
// import About from "./components/About";
// import Products from "./components/Products";
// import Infrastructure from "./components/Infrastructure";
// import Footer from "./components/Footer";
// import WhatsAppButton from "./components/whatsapp_button";

// import Enquiry from "./components/enquiry";

// export default function App() {
//   return (
//     <Router>
//       <Header />
//       <Navbar />
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               <Carousel />
//               <About />
//               <Products />
//               <Infrastructure />
//             </>
//           }
//         />
//         <Route path="/enquiry" element={<Enquiry />} />
//       </Routes>
//       <Footer />
//       <WhatsAppButton />
//     </Router>
//   );
// }




// working latest 26/10/25 evening before responsive

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Header from "./components/Header";
// import Navbar from "./components/Navbar";
// import Carousel from "./components/Carousel";
// import About from "./components/About";
// import Products from "./components/Products";
// import Infrastructure from "./components/Infrastructure";
// import Footer from "./components/Footer";
// import WhatsAppButton from "./components/whatsapp_button";

// import Enquiry from "./components/enquiry";
// import CategoryProducts from "./components/CategoryProducts";
// import ProductDetail from "./components/ProductDetail";

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Home Page */}
//         <Route
//           path="/"
//           element={
//             <>
//               <Header />
//               <Navbar />
//               <Carousel />
//               <About />
//               <Products />
//               <Infrastructure />
//               <Footer />
//               <WhatsAppButton />
//             </>
//           }
//         />

//         {/* Enquiry Page */}
//         <Route path="/enquiry" element={<Enquiry />} />

//         {/* Category Products Page (Level 2) */}
//         <Route path="/category/:categorySlug" element={<CategoryProducts />} />

//         {/* Product Detail Page (Level 3) */}
//         <Route path="/product/:categorySlug/:productId" element={<ProductDetail />} />
//       </Routes>
//     </Router>
//   );
// }


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import About from "./components/About";
import Products from "./components/Products";
import Infrastructure from "./components/Infrastructure";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/whatsapp_button";

import Enquiry from "./components/enquiry";
import CategoryProducts from "./components/CategoryProducts";
import ProductDetail from "./components/ProductDetail";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import InfrastructurePage from "./components/InfrastructurePage";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Header />
              <Navbar />
              <Carousel />
              <About />
              <Products />
              <Infrastructure />
              <Footer />
              <WhatsAppButton />
            </>
          }
        />

        {/* About Page */}
        <Route path="/about" element={<AboutPage />} />

        {/* Enquiry Page */}
        <Route path="/enquiry" element={<Enquiry />} />

        {/* Category Products Page (Level 2) */}
        <Route path="/category/:categorySlug" element={<CategoryProducts />} />

        {/* Product Detail Page (Level 3) */}
        <Route path="/product/:categorySlug/:productId" element={<ProductDetail />} />

         {/* Contact Page */}
        <Route path="/contact" element={<ContactPage />} />

          {/* Infrastructure Page */}
        <Route path="/infrastructure" element={<InfrastructurePage />} />
      </Routes>
    </Router>
  );
}
