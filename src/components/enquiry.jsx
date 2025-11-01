import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar"; // Assuming Navbar is in components folder

export default function Enquiry() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    company: "",
    zip: "",
    city: "",
    country: "",
    comments: "",
  });

  // status will hold "SUCCESS", "FAILED", or ""
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .send(
        // "service_f53cy7p",
        "service_2l8gaqf",
        "template_fj77ofs",
        // "template_qcthd7m",
        formData,
        "gxkha6GpZTTXxobFH"
        // "1RgY5zBHdU_V9taoV"
      )
      .then(
        (result) => {
          setStatus("SUCCESS");
          setLoading(false);
          setFormData({
            name: "",
            address: "",
            email: "",
            phone: "",
            company: "",
            zip: "",
            city: "",
            country: "",
            comments: "",
          });
        },
        (error) => {
          setStatus("FAILED");
          setLoading(false);
          console.error(error.text);
        }
      );
  };

  const renderStatusMessage = () => {
    if (status === "SUCCESS") {
      return (
        <p className="text-center mt-4 p-3 rounded-md bg-green-100 text-green-700 font-semibold flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Your enquiry has been sent successfully!
        </p>
      );
    }
    if (status === "FAILED") {
      return (
        <p className="text-center mt-4 p-3 rounded-md bg-red-100 text-red-700 font-semibold flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Submission failed. Please try again later.
        </p>
      );
    }
    return null;
  };

  // Common input class for clean look and feel
  const inputClass =
    "w-full border rounded-lg border-gray-300 p-3 focus:ring-green-500 focus:border-green-500 transition duration-150";

  return (
    <>
      <Header />
      <Navbar />
      <section className="py-12 sm:py-16 bg-gray-50 px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-green-900 text-center mb-8 sm:mb-12">
          Request a Quote / Send an Enquiry
        </h2>

        <form
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto bg-white p-6 sm:p-10 rounded-xl shadow-2xl space-y-6"
        >
          <p className="text-gray-600 text-sm text-center mb-4">* All fields are required</p>

          {/* Contact Details Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="name">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="company">
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
          
          {/* Email and Phone Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Email */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="email">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="phone">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>


          {/* Address */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700" htmlFor="address">
              Address (Street/Line 1) <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`${inputClass} h-24 resize-none`}
            />
          </div>

          {/* City, Zip, Country Grid */}
          <div className="grid sm:grid-cols-3 gap-6">
            {/* City */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="city">
                City <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            
            {/* Zip */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="zip">
                Zip / Postal Code <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                name="zip"
                value={formData.zip}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Country */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="country">
                Country <span className="text-red-500">*</span>
              </label>
              <select
                required
                name="country"
                value={formData.country}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="" disabled>Select your country</option>
                <option value="India">India</option>
                <option value="USA">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="Australia">Australia</option>
                <option value="Canada">Canada</option>
                {/* Add more countries here */}
              </select>
            </div>
          </div>

          {/* Comments */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700" htmlFor="comments">
              Specific Requirements / Products of Interest <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              placeholder="E.g., I am interested in Dehydrated Spinach Powder (500kg monthly) and Ashwagandha Powder (100kg quarterly)."
              className={`${inputClass} h-32 resize-none`}
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:space-x-6 justify-center pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-150 disabled:bg-green-400 disabled:cursor-not-allowed"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white inline-block mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Submit Enquiry'
              )}
            </button>
            <button
              type="reset"
              onClick={() => { setFormData({ name: "", address: "", email: "", phone: "", company: "", zip: "", city: "", country: "", comments: "", }); setStatus(""); }}
              className="w-full sm:w-auto bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-500 transition duration-150"
            >
              Reset Form
            </button>
          </div>

          {/* Submission status */}
          {renderStatusMessage()}
        </form>
      </section>
      <Footer />
    </>
  );
}