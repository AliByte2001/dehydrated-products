import { useLocation, useNavigate } from "react-router-dom";
import React from "react";

function FooterNavLink({ homeId, routeTo, className, children }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const onClick = (e) => {
    e.preventDefault();
    if (pathname === "/") {
      const el = document.getElementById(homeId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(routeTo);
    }
  };

  // Provide a meaningful href for accessibility; click is intercepted.
  const href = pathname === "/" ? `/#${homeId}` : routeTo;

  return (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer
      id="contactus"
      className="bg-green-800 text-white py-10 sm:py-12 lg:py-16 text-sm sm:text-base"
    >
      <div
        className="
          max-w-6xl xl:max-w-7xl 2xl:max-w-8xl 
          mx-auto 
          px-4 sm:px-6 lg:px-8 xl:px-10 
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 
          gap-8 lg:gap-6 xl:gap-8
        "
      >
        {/* 1. Contact Us */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold mb-3">Contact Us</h3>
          <div className="space-y-3">
            {/* First Email */}
            <a
              href="mailto:kisanagro2023@gmail.com"
              className="flex items-center space-x-2 hover:text-yellow-300"
            >
              <span
                dangerouslySetInnerHTML={{
                  __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"/></svg>`,
                }}
              />
              <span>Email: kisanagro2023@gmail.com</span>
            </a>

            {/* Second Email */}
            <a
              href="mailto:richnutra@gmail.com"
              className="flex items-center space-x-2 hover:text-yellow-300"
            >
              <span
                dangerouslySetInnerHTML={{
                  __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"/></svg>`,
                }}
              />
              <span>Email: richnutra@gmail.com</span>
            </a>

            <a
              href="tel:+919370110092"
              className="flex items-center space-x-2 hover:text-yellow-300"
            >
              <span
                dangerouslySetInnerHTML={{
                  __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z"/></svg>`,
                }}
              />
              <span>Phone: +91-9370110092</span>
            </a>

            <div className="flex items-center space-x-2 mt-1">
              <span
                dangerouslySetInnerHTML={{
                  __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z"/></svg>`,
                }}
              />
              <span>Address: F49, MIDC, Bhusawal, Maharashtra -425307, India</span>
            </div>
          </div>
        </div>

        {/* 2. Quick Links */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <FooterNavLink
                homeId="aboutus"
                routeTo="/about"
                className="hover:text-yellow-300 transition-colors"
              >
                About Us
              </FooterNavLink>
            </li>
            <li>
              <FooterNavLink
                homeId="products"
                routeTo="/"
                className="hover:text-yellow-300 transition-colors"
              >
                Products
              </FooterNavLink>
            </li>
            <li>
              <FooterNavLink
                homeId="infrastructure"
                routeTo="/infrastructure"
                className="hover:text-yellow-300 transition-colors"
              >
                Infrastructure
              </FooterNavLink>
            </li>
            <li>
              {/* Enquiry is a dedicated page already */}
              <a href="/enquiry" className="hover:text-yellow-300 transition-colors">
                Enquiry
              </a>
            </li>
          </ul>
        </div>

        {/* 3. Follow Us */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold mb-3">Follow Us</h3>
          <div className="flex space-x-5 sm:space-x-4 mt-3">
            <a
              href="https://www.facebook.com/share/163yUKXi4T/"
              target="_blank"
              rel="noopener"
              className="hover:text-yellow-300 transition-colors"
              aria-label="Meta"
              dangerouslySetInnerHTML={{
                __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M640 381.9C640 473.2 600.6 530.4 529.7 530.4C467.1 530.4 433.9 495.8 372.8 393.8L341.4 341.2C333.1 328.7 326.9 317 320.2 306.2C300.1 340 273.1 389.2 273.1 389.2C206.1 505.8 168.5 530.4 116.2 530.4C43.4 530.4 0 473.1 0 384.5C0 241.5 79.8 106.4 183.9 106.4C234.1 106.4 277.7 131.1 328.7 195.9C365.8 145.8 406.8 106.4 459.3 106.4C558.4 106.4 640 232.1 640 381.9zM287.4 256.2C244.5 194.1 216.5 175.7 183 175.7C121.1 175.7 69.2 281.8 69.2 385.7C69.2 434.2 87.7 461.4 118.8 461.4C149 461.4 167.8 442.4 222 357.6C222 357.6 246.7 318.5 287.4 256.2zM531.2 461.4C563.4 461.4 578.1 433.9 578.1 386.5C578.1 262.3 523.8 161.1 454.9 161.1C421.7 161.1 393.8 187 360 239.1C369.4 252.9 379.1 268.1 389.3 284.5L426.8 346.9C485.5 441 500.3 461.4 531.2 461.4z"/></svg>`,
              }}
            />
            <a
              href="https://www.linkedin.com/in/wasim-sayyed-3a49a52b6"
              target="_blank"
              rel="noopener"
              className="hover:text-yellow-300 transition-colors"
              aria-label="LinkedIn"
              dangerouslySetInnerHTML={{
                __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"/></svg>`,
              }}
            />
            <a
              href="https://www.instagram.com/richnutra"
              target="_blank"
              rel="noopener"
              className="hover:text-yellow-300 transition-colors"
              aria-label="Instagram"
              dangerouslySetInnerHTML={{
                __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z"/></svg>`,
              }}
            />
            <a
              href="https://youtube.com/@richnutra?si=C63jE1eyHqhkRJ6E"
              target="_blank"
              rel="noopener"
              className="hover:text-yellow-300 transition-colors"
              aria-label="YouTube"
              dangerouslySetInnerHTML={{
                __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z"/></svg>`,
              }}
            />
            <a
              href="https://wa.me/9370110092"
              target="_blank"
              rel="noopener"
              className="hover:text-yellow-300 transition-colors"
              aria-label="WhatsApp"
              dangerouslySetInnerHTML={{
                __html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="h-6 w-6 fill-current"><path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"/></svg>`,
              }}
            />

            <a
              href="https://www.amazon.in/l/27943762031?me=A2LH3AMGR7LS8J&tag=ShopReferral_7d3bb164-1df2-447b-898d-98b093428fea&ref=sf_seller_app_share_new_ls_srb"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Rich Nutra on Amazon"
              className="inline-flex items-center justify-center h-6 w-6 text-current hover:text-yellow-300 transition-colors"
              title="Amazon Store"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                className="h-6 w-6 fill-current"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M353.7 226.7C305 228.5 184.2 242.2 184.2 344.2C184.2 453.7 322.5 458.2 367.7 387.4C374.2 397.6 403.1 424.9 413 434.2L469.8 378.2C469.8 378.2 437.5 352.9 437.5 325.4L437.5 178.3C437.5 153 413 96 325.2 96C237.2 96 190.5 151 190.5 200.3L264 207.1C280.3 157.6 318.2 157.6 318.2 157.6C358.9 157.5 353.7 187.4 353.7 226.7zM353.7 313.5C353.7 393.5 269.5 381.5 269.5 330.7C269.5 283.5 320 274 353.7 272.9L353.7 313.5zM489.7 477C482 487 419.7 544 315.2 544C210.7 544 130.7 472.5 106.2 443C99.4 435.3 107.2 431.7 111.7 434.7C185 479.2 299.5 552.5 484.2 465C491.7 461.3 497.5 467 489.7 477zM529.5 479.2C523 495 513.5 506 508.3 510.2C502.8 514.7 498.8 512.9 501.8 506.4C504.8 499.9 521.1 459.9 514.5 451.4C508 443.1 477.5 447.1 466.5 448.2C455.7 449.2 453.5 450.2 452.5 447.9C450.2 442.2 474.2 432.4 490 430.4C505.7 428.6 531 429.6 536 436.1C539.7 441.2 536 463.2 529.5 479.2z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* 4. Our Location */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="text-lg sm:text-xl font-bold mb-3">Our Location</h3>
          <iframe
            title="Kisan Agro Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.5849317002267!2d75.80543067471392!3d21.00926898844877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd9a50b3c00fecf%3A0x60c8359d20b738c1!2sKisan%20Agro!5e0!3m2!1sen!2sin!4v1761139429606!5m2!1sen!2sin"
            width="100%"
            height="200"
            style={{ border: 0, borderRadius: "8px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="shadow-md"
          ></iframe>
        </div>
      </div>

      {/* Copyright & Attribution */}
      <p className="mt-8 sm:mt-10 lg:mt-12 text-xs sm:text-sm border-t border-green-700/50 pt-6 px-4 flex flex-col sm:flex-row justify-center sm:justify-between items-center space-y-2 sm:space-y-0">
        <span className="order-2 sm:order-1 sm:absolute sm:left-1/2 sm:transform sm:-translate-x-1/2">
          © 2025 RICH NUTRA. All rights reserved.
        </span>

        <span className="order-1 sm:order-2 sm:ml-auto">
          Design By:{" "}
          <a
            href="mailto:anasalisayyed258@gmail.com"
            className="text-yellow-300 hover:text-white transition-colors"
          >
            Anasali Sayyed
          </a>
        </span>
      </p>
    </footer>
  );
}
