"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";

// -------------------------------------------------------------------------
// 1. EDIT YOUR PHOTOS HERE
// Replace these URLs with your own images.
// You can put images in the /public folder and reference them as "/image1.jpg"
// -------------------------------------------------------------------------
const media = [
  "/images/vid1.jpeg",
  "/images/vid2.mp4",
  "/images/vid3.mp4",
  "/images/vid4.mp4",
  "/images/vid5.jpeg",
  "/images/vid6.jpeg",
  "/images/vid7.jpeg",
  "/images/vid8.jpeg",
  "/images/vid9.jpeg",
];

// -------------------------------------------------------------------------
// 2. THE GUILT TRIP PHRASES
// These show up on the "No" button as she keeps clicking it.
// -------------------------------------------------------------------------
const phrases = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Nawa o! Click Yes *Blows Powder*",
  "Don't do this to me :(",
  "Chimo...",
  "You're breaking my heart!",
  "please?",
  "I'll buy you yogurt!",
  "CHINEKE!",
  "Okay, I'm actually sad now.",
  "Just say YES already! ❤️",
];

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
  };

  const isVideo = (path: string) => path.toLowerCase().endsWith('.mp4');

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % media.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const getNoButtonText = () => {
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen overflow-hidden selection:bg-rose-500 selection:text-white"
      style={{
        backgroundImage: "url('/Body Background.jpg')",
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#fce7f3"
      }}
    >
      <div className="w-full max-w-md p-4">
        {yesPressed ? (
          /* --------------------------------------------------
             SUCCESS STATE (Premium Slideshow)
             -------------------------------------------------- */
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center p-8 bg-gradient-to-br from-white via-pink-50 to-rose-50 backdrop-blur-md rounded-3xl shadow-2xl border-8 border-white"
          >
            <h1 className="text-5xl font-extrabold text-rose-500 mb-8 text-center drop-shadow-sm">
              Knew it! 💕
            </h1>
            
            {/* Premium Media Slideshow Frame */}
            <div 
              onClick={() => setIsFullScreen(true)}
              className="relative w-96 h-96 bg-gradient-to-br from-pink-100 to-rose-100 rounded-3xl overflow-hidden shadow-2xl border-8 border-white mb-8 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <AnimatePresence mode="wait">
                {isVideo(media[currentImageIndex]) ? (
                  <motion.video
                    key={currentImageIndex}
                    src={media[currentImageIndex]}
                    autoPlay
                    loop
                    muted
                    className="absolute w-full h-full object-cover"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.4 }}
                  />
                ) : (
                  <motion.img
                    key={currentImageIndex}
                    src={media[currentImageIndex]}
                    alt="Us"
                    className="absolute w-full h-full object-cover"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.4 }}
                  />
                )}
              </AnimatePresence>
              
              {/* Media Counter */}
              <div className="absolute bottom-4 right-4 bg-rose-500/90 text-white px-3 py-1 rounded-full text-sm font-bold">
                {currentImageIndex + 1} / {media.length}
              </div>
              
              {/* Click to expand hint */}
              <div className="absolute top-3 left-3 bg-white/80 text-rose-500 px-3 py-1 rounded-full text-xs font-semibold">
                👆 Click to expand
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-6 mb-8">
              <button
                onClick={prevImage}
                className="bg-rose-500 hover:bg-rose-600 text-white p-4 rounded-full shadow-lg transition transform active:scale-95"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                onClick={nextImage}
                className="bg-rose-500 hover:bg-rose-600 text-white p-4 rounded-full shadow-lg transition transform active:scale-95"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            {/* Spotify Music Player */}
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white mb-6">
              <iframe
                style={{ borderRadius: "12px" }}
                src="https://open.spotify.com/embed/track/0tgVpDi06FyKpA1z0VMD4v?utm_source=generator"
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>

            <p className="text-rose-500 text-sm font-semibold text-center mb-6">
              ❤️ You make me the happiest! ❤️
            </p>

            <button
              onClick={() => {
                setYesPressed(false);
                setCurrentImageIndex(0);
                setNoCount(0);
              }}
              className="px-8 py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full shadow-lg transition transform active:scale-95"
            >
              Start Over 🔄
            </button>
          </motion.div>
        ) : (
          /* --------------------------------------------------
             QUESTION STATE
             -------------------------------------------------- */
          <div className="flex flex-col items-center text-center p-8 bg-black/40 backdrop-blur-sm rounded-3xl shadow-2xl border-4 border-white/30">
            {/* Cute bouncing graphic */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="mb-8"
            >
              <Heart className="w-24 h-24 text-rose-500 fill-rose-500 drop-shadow-xl" />
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)] mb-12 tracking-wide">
              Will you be my Val?
            </h1>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              {/* YES BUTTON */}
              <button
                className={`rounded-2xl bg-rose-500 text-white font-black shadow-[0_6px_0_#be123c] hover:shadow-[0_4px_0_#be123c] hover:translate-y-[2px] transition-all duration-200 z-10`}
                style={{ fontSize: noCount * 20 + 16 }} // Grow font size
                onClick={handleYesClick}
              >
                <span className="px-8 py-4 block">YES</span>
              </button>

              {/* NO BUTTON */}
              <button
                onClick={handleNoClick}
                className="rounded-xl bg-white text-rose-400 font-bold px-8 py-4 shadow-[0_4px_0_#e5e7eb] hover:bg-gray-50 transition-all duration-200 hover:scale-95"
              >
                {noCount === 0 ? "No" : getNoButtonText()}
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Fullscreen Media Viewer */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFullScreen(false)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {isVideo(media[currentImageIndex]) ? (
                <video
                  src={media[currentImageIndex]}
                  autoPlay
                  loop
                  controls
                  className="w-full h-full object-contain rounded-xl"
                />
              ) : (
                <img
                  src={media[currentImageIndex]}
                  alt="Full view"
                  className="w-full h-full object-contain rounded-xl"
                />
              )}
              
              {/* Close button */}
              <button
                onClick={() => setIsFullScreen(false)}
                className="absolute top-4 right-4 bg-rose-500 hover:bg-rose-600 text-white p-2 rounded-full shadow-lg transition"
              >
                ✕
              </button>
              
              {/* Navigation arrows in fullscreen */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-rose-500/80 hover:bg-rose-600 text-white p-3 rounded-full shadow-lg transition"
              >
                <ChevronLeft size={32} />
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-rose-500/80 hover:bg-rose-600 text-white p-3 rounded-full shadow-lg transition"
              >
                <ChevronRight size={32} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating Hearts Background (Decoration) */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400/20"
            initial={{
              x: Math.random() * 100 + "vw",
              y: Math.random() * 100 + "vh",
            }}
            animate={{
              y: [null, Math.random() * -100],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Heart size={Math.random() * 50 + 20} fill="currentColor" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
