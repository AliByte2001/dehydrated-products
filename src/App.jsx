import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import About from "./components/About";
import Products from "./components/Products";
import Infrastructure from "./components/Infrastructure";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/whatsapp_button";
import ScrollToTop from "./components/ScrollToTop";

import Enquiry from "./components/enquiry";
import CategoryProducts from "./components/CategoryProducts";
import ProductDetail from "./components/ProductDetail";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import InfrastructurePage from "./components/InfrastructurePage";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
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
