import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Heart, Music, Sparkles, Star } from "lucide-react";

// Assets
import cloudBg from "@assets/generated_images/soft_pastel_pink_and_lavender_watercolor_clouds_background_texture.png";
import cakeImg from "@assets/generated_images/cute_3d_birthday_cake_with_candles_and_pastel_frosting.png";

// Placeholder data for memories (in a real app, these would be user photos)
const memories = [
  { id: 1, color: "bg-pink-200", rotate: "-rotate-2", caption: "Sweetest Smile" },
  { id: 2, color: "bg-purple-200", rotate: "rotate-3", caption: "Best Laugh" },
  { id: 3, color: "bg-yellow-200", rotate: "-rotate-1", caption: "Crazy Adventures" },
];

export default function Birthday() {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [giftOpened, setGiftOpened] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground font-body selection:bg-pink-200">
      {/* Background Texture */}
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none"
        style={{ 
          backgroundImage: `url(${cloudBg})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }} 
      />

      {/* Confetti */}
      <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={200} recycle={true} gravity={0.05} colors={['#FFC0CB', '#DDA0DD', '#FFD700', '#FFF']} />

      {/* Navigation / Audio Toggle */}
      <nav className="fixed top-0 w-full p-4 z-50 flex justify-end">
        <Button 
          variant="outline" 
          size="icon" 
          className="rounded-full bg-white/80 backdrop-blur-sm border-pink-200 hover:bg-pink-100 text-pink-500 shadow-sm"
          onClick={() => setAudioPlaying(!audioPlaying)}
        >
          {audioPlaying ? <Music className="animate-pulse" /> : <Music className="opacity-50" />}
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-4 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="mb-8 relative z-10"
          >
            <img 
              src={cakeImg} 
              alt="Birthday Cake" 
              className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl mx-auto"
            />
          </motion.div>
          
          <motion.h1 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
            className="text-6xl md:text-8xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 mb-4 drop-shadow-sm pb-2"
          >
            Happy Birthday <br/><span className="text-pink-500">Rutvi!</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xl md:text-2xl text-purple-800/80 font-medium max-w-md mx-auto"
          >
            Wishing the sweetest girl the most magical day ever! ✨
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce"
        >
          <div className="text-pink-300">
            <Heart size={32} fill="currentColor" />
          </div>
        </motion.div>
      </section>

      {/* Message Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/80 backdrop-blur-md border-pink-100 shadow-xl overflow-hidden">
            <CardContent className="p-8 md:p-12 text-center">
              <Sparkles className="inline-block text-yellow-400 mb-6 w-12 h-12" />
              <h2 className="text-4xl font-heading text-purple-600 mb-6">A Special Note</h2>
              <p className="text-lg md:text-xl leading-relaxed text-gray-600 mb-6 font-medium">
                "Rutvi, may your day be filled with laughter, love, and endless joy. 
                You bring so much brightness to the world, just like a little ray of sunshine. 
                Keep shining, keep smiling, and have the best birthday ever!"
              </p>
              <div className="flex justify-center gap-2">
                <Star className="text-pink-300 w-6 h-6" fill="currentColor" />
                <Star className="text-purple-300 w-6 h-6" fill="currentColor" />
                <Star className="text-pink-300 w-6 h-6" fill="currentColor" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Memories Gallery */}
      <section className="py-20 px-4 relative z-10">
        <h2 className="text-5xl font-heading text-center text-pink-500 mb-16">Sweet Memories</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-4">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
              className={`relative aspect-[3/4] ${memory.color} rounded-xl shadow-lg p-4 pb-12 flex flex-col items-center justify-center transform ${memory.rotate} transition-all duration-300 cursor-pointer border-4 border-white`}
            >
              <div className="w-full h-full bg-white/50 rounded-lg flex items-center justify-center overflow-hidden">
                <span className="text-4xl opacity-50">📷</span>
              </div>
              <div className="absolute bottom-4 font-heading text-xl text-purple-700">
                {memory.caption}
              </div>
              <div className="absolute -top-3 bg-white/30 backdrop-blur-sm w-24 h-6 rotate-3 rounded-sm shadow-sm" /> {/* Tape effect */}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gift Section */}
      <section className="py-32 px-4 relative z-10 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          {!giftOpened ? (
            <motion.div
              key="closed-gift"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="cursor-pointer"
              onClick={() => setGiftOpened(true)}
            >
              <motion.div
                animate={{ rotate: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                className="bg-white p-8 rounded-full shadow-2xl shadow-pink-200/50 mb-8 hover:shadow-pink-300/50 transition-shadow"
              >
                <Gift size={80} className="text-pink-500" />
              </motion.div>
              <p className="text-2xl font-heading text-purple-600 animate-pulse">Tap to Open Your Gift!</p>
            </motion.div>
          ) : (
            <motion.div
              key="opened-gift"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="bg-white/90 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-pink-200 max-w-lg mx-auto"
            >
              <h3 className="text-3xl font-heading text-pink-500 mb-4">Surprise! 🎉</h3>
              <p className="text-xl text-gray-600 mb-8">
                Sending you a massive virtual hug and a wish for all your dreams to come true!
                <br/><br/>
                (And maybe a real treat is waiting for you soon! 🍰)
              </p>
              <Button 
                className="bg-pink-400 hover:bg-pink-500 text-white rounded-full px-8 py-6 text-lg font-bold shadow-lg shadow-pink-200"
                onClick={() => setGiftOpened(false)}
              >
                Yay! Thank you! 💖
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-purple-300 font-medium relative z-10">
        <p>Made with 💖 for Rutvi</p>
      </footer>
    </div>
  );
}
