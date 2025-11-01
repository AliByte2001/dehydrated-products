import { useEffect, useRef, useState } from "react";

import video6 from '../assets/CB6.mp4';
import video7 from '../assets/CB7.mp4';
import video8 from '../assets/CB8.mp4';

const videos = [
 { src: video6 }, 
 { src: video7 },
 { src: video8 },
];

export default function CarouselBlurFill() {
 const [index, setIndex] = useState(0);
 const videoRefs = useRef([]);

 useEffect(() => {
 // Logic to play/pause videos based on the current index
 videoRefs.current.forEach((vid, i) => {
 if (!vid) return;
 if (i === index) {
 // Attempt to play the current video
 const playPromise = vid.play();
 if (playPromise && typeof playPromise.then === "function") {
 playPromise.catch(() => {}); // Catch play errors (e.g., if user hasn't interacted)
}
} else {
// Pause and reset other videos
vid.pause();
vid.currentTime = 0;
}
});
}, [index]);

// Function to move to the next slide when the current video ends
 const handleEnded = () => setIndex((prev) => (prev + 1) % videos.length);

 return (
 <div
 className="
 relative w-full overflow-hidden
 /* HEIGHT ADJUSTMENTS for all screen sizes */
 h-[65vh] /* Base: Mobile S/M */
 sm:h-[70vh] /* Mobile L / Tab */
 md:h-[75vh] /* Tab / Small Laptop */
 lg:h-[80vh] /* Laptop */
 xl:h-[85vh] /* Laptop L / Desktop */
 2xl:h-[88vh] /* 4K */
 "
 >
 {/* 1. Blurred Background Videos (Always loop/muted/scaled) */}
 {videos.map((item, i) => (
 <video
 key={`${item.src}-bg`}
 // 'item.src' is now the correct VITE-processed path!
 src={item.src}
 className={`
 absolute inset-0 w-full h-full
 ${i === index ? "opacity-100" : "opacity-0"}
 transition-opacity duration-700
 object-cover
  scale-110
`}
muted
playsInline
autoPlay={false} // Managed by JS in effect or using onCanPlay
loop
onCanPlay={(e) => {
// This is a failsafe for immediate play, but useEffect is controlling it
 if (i === index) e.currentTarget.play().catch(() => {});
 }}
 // Note: Tailwind doesn't support 'filter', so inline style is appropriate
 style={{ filter: "blur(16px) brightness(0.8)" }}
 />
))}

 {/* 2. Main Foreground Videos (Ref-controlled, non-looping, object-contain) */}
 {videos.map((item, i) => (
  <video
   key={item.src}
   ref={(el) => (videoRefs.current[i] = el)}
   // 'item.src' is now the correct VITE-processed path!
   src={item.src}
   className={`
  absolute inset-0 w-full h-full
  transition-opacity duration-700
  ${i === index ? "opacity-100" : "opacity-0"}
  object-contain
   `}
   muted
   playsInline
   // Only preload the active video to save bandwidth/speed
   preload={i === index ? "auto" : "metadata"}
   onEnded={handleEnded}
   loop={false}
   autoPlay={false} // Managed by useEffect for precise control
   style={{ objectPosition: "center center", backgroundColor: "transparent" }}
  />
 ))}

 {/* 3. Dot Navigation (Adjusted for better mobile visibility) */}
 <div 
  className="
   absolute bottom-4 sm:bottom-6 md:bottom-8 lg:bottom-10 
   left-1/2 -translate-x-1/2 
   flex gap-2 sm:gap-3 z-10 /* Added z-10 to ensure dots are above videos */
  "
 >
  {videos.map((_, i) => (
   <span
  key={i}
  className={`
   h-2 sm:h-3 
   w-2 sm:w-3 
   rounded-full transition-all duration-300
   /* Active/Inactive state widths */
   ${i === index ? "bg-white w-6 sm:w-8" : "bg-white/50"}
  `}
  // Add a click handler to allow navigation on mobile/desktop
  onClick={() => setIndex(i)} 
   />
  ))}
 </div>
  </div>
 );
}