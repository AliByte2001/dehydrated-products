import logo from '../assets/Logo5.PNG';

export default function Header() {
 return (
  // Base height h-20 for S/M mobile, scales up to h-28 for Desktop/4K
  <header className="relative bg-green-100 shadow h-20 sm:h-20 md:h-24 lg:h-24 xl:h-28 2xl:h-28 overflow-hidden">
   
   {/* Logo pinned to top-left, adjusted for responsiveness. */}
   <img
    src={logo}
    alt="Kisan Agro"
    className="
     absolute left-1 top-0 
     h-[150%] sm:h-[130%] md:h-[120%] lg:h-[120%] xl:h-[120%] 2xl:h-[120%] w-auto 
     object-cover pointer-events-none select-none

     /* Adjusting logo position based on screen size */
     -translate-x-3 -translate-y-3 
     sm:-translate-x-3 sm:-translate-y-3
     md:-translate-x-3 md:-translate-y-2
     lg:-translate-x-3 lg:-translate-y-2
    "
   />

   {/* Right-aligned company name 
    - pr-4 on mobile, pr-6 on larger screens
    - Font size scaling from 2xl (S/M mobile) up to 5xl (Desktop/4K)
   */}
   <div className="h-full flex items-center justify-end pr-4 sm:pr-4 md:pr-6 lg:pr-8 xl:pr-10 2xl:pr-12">
    <h1 className="
     text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-5xl 
     font-extrabold text-green-900 tracking-wide 
     whitespace-nowrap /* Prevents wrapping on smaller screens */
    ">
     RICH NUTRA
    </h1>
   </div>
  </header>
 );
}