import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// --- Vegetable Imports ---
import redOnion from '../assets/dehydrated-red-onion-flakes-453.jpeg';
import onionWhatsapp from '../assets/WhatsApp_Image_2025-10-28_at_5.09.52_PM-removebg-preview.png';
import oni1 from '../assets/ONI1.jpeg';
import oni2 from '../assets/ONI2.jpeg';

import spin1 from '../assets/SPIN1.jpeg';
import spin2 from '../assets/SPIN2.jpeg';

import pum1 from '../assets/PUM1.jpeg';
import pum2 from '../assets/PUM2.jpeg';

import lee1 from '../assets/LEE1.jpeg';
import lee2 from '../assets/LEE2.jpeg';

// --- Fruit Imports ---
import bananaPowder from '../assets/Banana Powder.jpeg';
import ban1 from '../assets/BAN1.jpeg';
import ban2 from '../assets/BAN2.jpeg';
import ban3 from '../assets/BAN3.jpeg';
import ban4 from '../assets/BAN4.jpeg';

// --- Spices & Herbs Imports ---
import ore1 from '../assets/ORE1.jpeg';
import ore2 from '../assets/ORE2.jpeg';

import rose1 from '../assets/ROSE1.jpeg';
import rose2 from '../assets/ROSE2.jpeg';

import chil1 from '../assets/CHIL1.jpeg';
import chil2 from '../assets/CHIL2.jpeg';

// --- Superfood Imports ---
import ashwagandha from '../assets/Ashwagandha.jpeg';
import ash1 from '../assets/ASH1.jpeg';
import ash2 from '../assets/ASH2.jpeg';
import ash4 from '../assets/ASH4.jpeg';

import shatavari from '../assets/Shatavari.jpeg';
import shatavari2 from '../assets/Shatavari-2.jpeg';
import shatavariUse from '../assets/Shatavari-use.jpeg';

import mo1 from '../assets/MO1.jpeg';
import mo2 from '../assets/MO2.jpeg';

import whe1 from '../assets/WHE1.jpeg';
import whe2 from '../assets/WHE2.jpeg';


// Sample detailed product data (NOW USING IMPORTED VARIABLES)
const productDetails = {
  "vegetables/onion": {
    name: "Dehydrated Onion",
    images: [
      redOnion, 
      onionWhatsapp, 
      oni1, 
      oni2, 
    ],
    description:
      "Rich Nutra Onion Powder & flakes is made from 100% pure, naturally dried fresh onions, offering the same rich flavor and aroma as fresh onions in a convenient powdered form. It serves as an excellent seasoning for soups, sauces, curries, marinades, and snack mixes.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this off-white powder has a strong, natural onion aroma and taste. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors. Shell Life upto 24 months.",
    packaging:
      "Available in Bulk: 25kg, 30kg, 50kg bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Enhances flavor in cooking, supports heart health, boosts immunity, and provides natural antioxidants that promote overall wellness.",
  },
  "vegetables/spinach": {
    name: "Dehydrated Spinach",
    images: [spin1, spin2], 
    description:
      "Rich Nutra Spinach Powder is made from 100% pure, naturally dried spinach leaves, retaining their vibrant color and rich nutrient content. It’s an easy and healthy way to add the goodness of leafy greens to soups, smoothies, sauces, and baked dishes.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this deep green powder has a mild, earthy flavor. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors., Purity: 99.8%, Shelf Life: 24 months",
    packaging: "Bulk: 25kg, 30kg, 50kg bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Packed with iron, vitamins, and antioxidants, it helps boost energy, supports immunity, improves digestion, and promotes healthy skin and hair.",
  },
  "vegetables/pumpkin": {
    name: "Dehydrated Pumpkin",
    images: [pum1, pum2], 
    description:
      "Rich Nutra Pumpkin Powder is made from 100% pure, naturally dried ripe pumpkins, preserving their natural sweetness, flavor, and nutritional goodness. It’s perfect for soups, smoothies, bakery items, and baby foods, offering a rich source of vitamins and fiber.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this bright orange powder has a mildly sweet, earthy taste. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors., Purity: 99.9%, Shelf Life: 24 months",
    packaging: "Bulk: 25kg, 30kg bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Rich in vitamins A and C, antioxidants, and fiber, it supports eye health, boosts immunity, aids digestion, and promotes overall wellness naturally.",
  },
  "vegetables/leek": {
    name: "Dehydrated Leek",
    images: [lee1, lee2], 
    description:
      "Rich Nutra Leek Powder is made from 100% pure, naturally dried leeks, retaining their mild onion-garlic flavor and rich nutritional profile. It’s a versatile ingredient ideal for soups, sauces, seasonings, and ready-to-eat food mixes, adding both taste and health benefits.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this light green powder has a fresh, mild, savory aroma. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors, Purity: 99.9%, Shelf Life: 24 months.",
    packaging:
      "Bulk: 25kg, 30kg,bags | Micro: 100gm, 200gm, 500gm, 1kg containers",
    benefits:
      "Supports digestion, boosts immunity, promotes heart health, and enhances the natural flavor and nutrition of everyday meals.",
  },
  "fruits/banana": {
    name: "Dehydrated Banana Powder",
    images: [
      bananaPowder, 
      ban1, 
      ban2, 
      ban3, 
      ban4, 
    ],
    description:
      "Rich Nutra Banana Powder & flakes is made from 100% pure, naturally ripened Cavendish G9 bananas, gently dried to preserve their natural sweetness, flavor, and nutrients. It serves as a wholesome ingredient for smoothies, baby foods, and bakery items while providing instant energy and nourishment.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this light cream-colored powder has a naturally sweet aroma and taste. It is 100% natural, vegan, and free from additives, preservatives, or artificial flavors.",
    packaging: "Bulk: 25kg, 30kg, 50kg bags | Micro: 100gm, 200gm, 500gm, 1kg ",
    benefits:
      "Provides a natural energy boost, supports digestion, helps in muscle recovery, and is rich in potassium and essential vitamins for overall health and vitality.",
  },
  "spices-herbs/oregano": {
    name: "Oregano",
    images: [ore1, ore2], 
    description:
      "Rich Nutra Oregano Flakes is made from 100% pure, naturally dried oregano leaves, offering a strong, aromatic, and slightly peppery flavor. It’s an excellent seasoning for pizzas, pastas, soups, sauces, and marinades, bringing authentic Mediterranean taste to every dish.",
    specifications:
      "Finely milled to 80–100 mesh with moisture content below 5%, this greenish-brown Flakes retains its natural aroma and essential oils. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors., Purity: 99%, Shelf Life: 12 months",
    packaging: "Bulk: 25kg, 30kg,bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Rich in antioxidants and essential oils, it supports digestion, boosts immunity, and adds natural antibacterial and anti-inflammatory properties to your diet.",
  },
  "spices-herbs/rosemary": {
    name: "Rosemary",
    images: [rose1, rose2], 
    description:
      "Rich Nutra Rosemary Flakes is made from 100% pure, naturally dried rosemary leaves, known for their distinctive pine-like aroma and bold, savory flavor. It’s perfect for seasoning meats, soups, sauces, and baked dishes, adding a touch of freshness and depth to recipes.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this greenish-brown Flakes preserves the natural aroma and essential oils of rosemary. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors., Purity: 99%, Shelf Life: 12 months",
    packaging: "Bulk: 25kg, 30kg bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Rich in antioxidants, it helps improve digestion, boosts memory, supports heart health, and provides natural anti-inflammatory and antimicrobial properties.",
  },
  "spices-herbs/chili": {
    name: "Chili Flakes",
    images: [chil1, chil2], 
    description:
      "Rich Nutra Chilli Flakes are made from 100% pure, naturally sun-dried red chillies, delivering a bold, spicy kick and vibrant color to your dishes. Ideal for pizzas, pastas, soups, and marinades, they add heat and flavor to all kinds of cuisines.",
    specifications:
      "Coarsely crushed flakes with moisture content below 8%, featuring a bright red color and strong, natural aroma. They are 100% natural, vegan, and free from additives, preservatives, or artificial colors., Purity: 99.5%, Shelf Life: 12 months",
    packaging: "Bulk: 25kg, 30kg bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Enhances flavor and spice in food, boosts metabolism, supports digestion, and provides natural antioxidants that promote better circulation and overall health.",
  },
  "superfood/ashwagandha": {
    name: "Ashwagandha Powder",
    images: [
      ashwagandha, 
      ash1, 
      ash2, 
      ash4, 
    ],
    description:
      "Experience the ancient power of Ayurveda with Rich Nutra Ashwagandha Powder, made from 100% pure and naturally dried Withania somnifera roots. Known as the “Indian Ginseng,” Ashwagandha is a time-tested adaptogenic herb that helps the body manage stress, boost energy, improve vitality, and enhance overall well-being. Our Ashwagandha powder is carefully processed using advanced dehydration technology to preserve its natural nutrients and potency—completely free from additives, fillers, or preservatives. It supports mental clarity, immunity, and hormonal balance, making it an ideal daily supplement for modern lifestyles. How to Consume: Mix 1 teaspoon (3–5g) of Rich Nutra Ashwagandha Powder with warm water, milk, or your favorite smoothie once or twice daily. 100% Natural & Vegan | No Added Sugar, Colors, or Preservatives | Rich in Antioxidants & Adaptogenic Properties | Suitable for Smoothies, Shakes & Herbal Drinks. Ingredients: Pure Ashwagandha Root Powder. Shelf Life: 24 months from packaging. Available On: Amazon & Rich Nutra Official Website.",
    specifications:
      "Rich Nutra Ashwagandha Powder is made from 100% pure Withania somnifera roots, naturally dried and finely milled using advanced dehydration technology to preserve its nutrients and potency. This light brown, fine powder (80–100 mesh) has an earthy aroma and slightly bitter natural taste, with a moisture content below 5%. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors. It comes with a shelf life of 24 months from packaging. Store in a cool, dry place away from sunlight and moisture. Proudly made in India under the trusted Kisan Agro brand, Rich Nutra Ashwagandha Powder is FSSAI certified, and chemical-free, ensuring premium quality and purity in every pack.",
    packaging: "Bulk: 20kg, 30kg bags | Micro: 100gm, 200gm, 500gm, 1kg ",
    benefits:
      "Stress and Anxiety relief, energy boost,Enhance Memory,Supports Heart Health, immune support,Support Normal Joints And Nervous System,Balance Hormones,Improve Sleep",
  },
  "superfood/shatavari": {
    name: "Shatavari Powder",
    images: [
      shatavari, 
      shatavari2, 
      shatavariUse, 
    ],
    description:
      "Rich Nutra Shatavari Powder is made from 100% pure and naturally dried Asparagus racemosus roots, known in Ayurveda as the “Queen of Herbs” for women’s wellness. It helps support hormonal balance, boosts vitality, strengthens the reproductive system, and promotes overall health. Carefully processed using advanced dehydration technology, it retains its natural nutrients and purity—free from additives, preservatives, or artificial colors..",
    specifications:
      "Made from premium-grade Shatavari roots, finely milled to 80 mesh with moisture content below 5%. Light beige in color with a mildly sweet, earthy taste. 100% natural, vegan. with a 24-month shelf life. Store in a cool, dry place away from sunlight. FSSAI certified.",
    packaging: "Bulk: 20kg, 30kg bags | Micro: 100gm, 200gm, 500gm, 1kg ",
    benefits:
      "Supports hormonal balance and women’s reproductive health, enhances energy and stamina, promotes lactation, improves digestion, boosts immunity, and helps reduce stress naturally.",
  },
  "superfood/moringa": {
    name: "Moringa Powder",
    images: [mo1, mo2], 
    description:
      "Pure and natural Moringa leaf powder packed with essential vitamins, minerals, and antioxidants. Ideal for smoothies, teas, and daily health supplements.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this vibrant green powder has a mild, earthy taste. It is 100% natural, vegan, and free from additives or preservatives. with a 12-month shelf life. FSSAI certified..",
    packaging: "Bulk: 20kg, 30kg bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Helps improve energy levels, supports digestion and detoxification, strengthens immunity, promotes healthy skin and hair, and provides daily nutritional support naturally.",
  },
  "superfood/wheatgrass": {
    name: "Wheatgrass Powder",
    images: [whe1, whe2], 
    description:
      "Rich Nutra Wheatgrass Powder is made from 100% pure and naturally dried young wheatgrass leaves, carefully processed to retain their rich nutrients and chlorophyll content. Known as a natural detoxifier and energy booster, it’s an excellent source of vitamins, minerals, and antioxidants that support overall wellness.",
    specifications:
      "Finely milled to 80 mesh with moisture content below 5%, this bright green powder has a fresh, grassy taste. It is 100% natural, vegan, and free from additives, preservatives, or artificial colors, ensuring maximum purity and freshness.",
    packaging: "Bulk: 20kg, 30kg bags | Micro: 100gm, 200gm, 500gm, 1kg",
    benefits:
      "Supports natural detoxification, boosts energy and metabolism, strengthens immunity, improves digestion, and helps maintain healthy skin and overall vitality.",
  },
};

export default function ProductDetail() {
  const { categorySlug, productId } = useParams();
  const productKey = `${categorySlug}/${productId}`;
  const product = productDetails[productKey];

  if (!product) {
    return (
      <>
        <Header />
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl mb-4">Product not found</p>
            <Link to="/" className="text-green-600 hover:underline">Return to Home</Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Show Buy/Amazon only for selected products
  const amazonEligible = new Set([
    "superfood/ashwagandha",
    "superfood/shatavari",
    "fruits/banana",
  ]);

  const imageGridClasses =
    product.images.length > 1 ? "grid-cols-2" : "grid-cols-1";

  return (
    <>
      <Header />
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-8xl mx-auto bg-white shadow-xl rounded-lg p-6 sm:p-8 lg:p-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-900 mb-6">
            {product.name}
          </h1>

          {/* Product Images */}
          <div className={`grid ${imageGridClasses} gap-4 sm:gap-6 mb-8`}>
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} ${index + 1}`}
                className="w-full h-56 sm:h-80 lg:h-96 xl:h-[500px] object-contain bg-gray-100 rounded-lg shadow-md"
              />
            ))}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-green-800 mb-2">
                Description
              </h3>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-green-800 mb-2">
                Specifications
              </h3>
              <p className="text-gray-700 text-base sm:text-lg">
                {product.specifications}
              </p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-green-800 mb-2">
                Packaging
              </h3>
              <p className="text-gray-700 text-base sm:text-lg">
                {product.packaging}
              </p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-green-800 mb-2">
                Benefits
              </h3>
              <p className="text-gray-700 text-base sm:text-lg">
                {product.benefits}
              </p>

              {/* Buy row: only for eligible products */}
              {amazonEligible.has(productKey) && (
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-gray-900 font-semibold text-base sm:text-lg">
                    Buy:
                  </span>
                  <a
                    href="https://www.amazon.in/l/27943762031?me=A2LH3AMGR7LS8J&tag=ShopReferral_7d3bb164-1df2-447b-898d-98b093428fea&ref=sf_seller_app_share_new_ls_srb"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Rich Nutra on Amazon"
                    className="inline-flex items-center gap-2 text-green-700 hover:text-yellow-300 transition-colors"
                    title="Amazon Store"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      className="h-6 w-6 fill-current"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M353.7 226.7C305 228.5 184.2 242.2 184.2 344.2C184.2 453.7 322.5 458.2 367.7 387.4C374.2 397.6 403.1 424.9 413 434.2L469.8 378.2C469.8 378.2 437.5 352.9 437.5 325.4L437.5 178.3C437.5 153 413 96 325.2 96C237.2 96 190.5 151 190.5 200.3L264 207.1C280.3 157.6 318.2 157.6 318.2 157.6C358.9 157.5 353.7 187.4 353.7 226.7zM353.7 313.5C353.7 393.5 269.5 381.5 269.5 330.7C269.5 283.5 320 274 353.7 272.9L353.7 313.5zM489.7 477C482 487 419.7 544 315.2 544C210.7 544 130.7 472.5 106.2 443C99.4 435.3 107.2 431.7 111.7 434.7C185 479.2 299.5 552.5 484.2 465C491.7 461.3 497.5 467 489.7 477zM529.5 479.2C523 495 513.5 506 508.3 510.2C502.8 514.7 498.8 512.9 501.8 506.4C504.8 499.9 521.1 459.9 514.5 451.4C508 443.1 477.5 447.1 466.5 448.2C455.7 449.2 453.5 450.2 452.5 447.9C450.2 442.2 474.2 432.4 490 430.4C505.7 428.6 531 429.6 536 436.1C539.7 441.2 536 463.2 529.5 479.2z" />
                    </svg>
                    <span className="text-sm font-semibold">Amazon</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/enquiry"
              className="w-full sm:w-auto text-center bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold transition-colors"
            >
              Request Quote / Enquiry
            </Link>
            <Link
              to={`/category/${categorySlug}`}
              className="w-full sm:w-auto text-center bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 font-semibold transition-colors"
            >
              Back to Category
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}