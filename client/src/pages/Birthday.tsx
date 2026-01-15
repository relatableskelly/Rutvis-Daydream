import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Heart, Music, Sparkles, Star, Camera, MessageCircle, PartyPopper, Wand2, Flower2, ArrowRight, Volume2, VolumeX, Play } from "lucide-react";

// Assets
import cloudBg from "@assets/generated_images/soft_pastel_pink_and_lavender_watercolor_clouds_background_texture.png";
import cakeImg from "@assets/generated_images/cute_3d_birthday_cake_with_candles_and_pastel_frosting.png";

const memories = [
  { id: 1, color: "bg-pink-200", rotate: "-rotate-2", caption: "Sweetest Smile", emoji: "😊" },
  { id: 2, color: "bg-purple-200", rotate: "rotate-3", caption: "Best Laugh", emoji: "😂" },
  { id: 3, color: "bg-yellow-200", rotate: "-rotate-1", caption: "Crazy Adventures", emoji: "🌟" },
];

const compliments = [
  "You're an absolute star! ⭐",
  "Your kindness is contagious! 💖",
  "You make every day brighter! ☀️",
  "You're the most creative person I know! 🎨",
  "Your laugh is the best sound ever! 🎶",
];

export default function Birthday() {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [isStarted, setIsStarted] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [compliment, setCompliment] = useState("");
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number }[]>([]);
  const [isSparkling, setIsSparkling] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const addFloatingHeart = () => {
    const id = Date.now();
    const x = Math.random() * 80 + 10;
    setFloatingHearts(prev => [...prev, { id, x }]);
    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => h.id !== id));
    }, 3000);
  };

  const getNewCompliment = () => {
    const random = compliments[Math.floor(Math.random() * compliments.length)];
    setCompliment(random);
    setIsSparkling(true);
    setTimeout(() => setIsSparkling(false), 1000);
  };

  const startExperience = () => {
    setIsStarted(true);
    setAudioPlaying(true);
  };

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

      <AnimatePresence mode="wait">
        {!isStarted ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background/95 backdrop-blur-xl text-center p-6"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 1, -1, 0]
              }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="relative mb-12"
            >
              <div className="absolute -inset-8 bg-pink-300/20 blur-3xl rounded-full animate-pulse" />
              <motion.h1 
                className="text-7xl md:text-9xl font-heading text-transparent bg-clip-text bg-gradient-to-br from-pink-400 via-purple-400 to-pink-500 drop-shadow-2xl relative z-10 p-4"
              >
                Happy Birthday, <br/>
                <span className="text-pink-500">Rutvi</span>
              </motion.h1>
              <div className="absolute top-0 right-0 animate-bounce delay-100">
                <Sparkles className="text-yellow-400 w-12 h-12" />
              </div>
              <div className="absolute bottom-0 left-0 animate-bounce delay-300">
                <Sparkles className="text-pink-300 w-10 h-10" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col items-center gap-6"
            >
              <p className="text-purple-400 text-xl md:text-2xl font-medium tracking-wide italic">
                A special moment made just for you...
              </p>
              
              <Button 
                onClick={startExperience}
                className="group relative bg-white border-2 border-pink-200 text-pink-500 hover:bg-pink-50 rounded-full px-12 py-8 text-2xl font-heading shadow-xl shadow-pink-100/50 overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-100/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <Play className="mr-3 fill-pink-500" />
                Play Her Favourite Song
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            {/* Confetti */}
            <Confetti 
              width={windowSize.width} 
              height={windowSize.height} 
              numberOfPieces={isSparkling ? 500 : 150} 
              recycle={true} 
              gravity={0.05} 
              colors={['#FFC0CB', '#DDA0DD', '#FFD700', '#FFF', '#B0E0E6']} 
            />

            {/* Floating Hearts Container */}
            <div className="fixed inset-0 pointer-events-none z-50">
              <AnimatePresence>
                {floatingHearts.map(heart => (
                  <motion.div
                    key={heart.id}
                    initial={{ y: "100vh", x: `${heart.x}vw`, opacity: 0, scale: 0 }}
                    animate={{ y: "-10vh", opacity: 1, scale: [1, 1.5, 1] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 3, ease: "easeOut" }}
                    className="absolute text-pink-400"
                  >
                    <Heart fill="currentColor" size={32} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Navigation / Controls */}
            <nav className="fixed top-0 w-full p-4 z-50 flex justify-between items-center px-6">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="relative group">
                <Button 
                  variant="ghost" 
                  className="text-pink-500 font-heading text-xl hover:bg-transparent"
                  onClick={addFloatingHeart}
                >
                  <Flower2 className="mr-2" /> Love for Rutvi
                </Button>
                
                {/* Arrow and Tip */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 1 }}
                  className="absolute left-full ml-2 top-1/2 -translate-y-1/2 flex items-center pointer-events-none bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full border border-pink-100 whitespace-nowrap"
                >
                  <ArrowRight className="w-4 h-4 text-pink-400 mr-2 rotate-180" />
                  <span className="text-pink-400 font-bold text-sm">tap here</span>
                </motion.div>
              </motion.div>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="rounded-full bg-white/80 backdrop-blur-sm border-pink-200 hover:bg-pink-100 text-pink-500 shadow-sm transition-all"
                  onClick={() => setAudioPlaying(!audioPlaying)}
                >
                  {audioPlaying ? <Volume2 className="animate-pulse" /> : <VolumeX className="opacity-50" />}
                </Button>
              </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col items-center justify-center p-4 text-center z-10 pt-20">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative"
              >
                <motion.div 
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [-2, 2, -2]
                  }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="mb-8 relative z-10"
                  onClick={addFloatingHeart}
                >
                  <img 
                    src={cakeImg} 
                    alt="Birthday Cake" 
                    className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl mx-auto cursor-pointer"
                  />
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-4 -right-4 bg-yellow-400 text-white p-3 rounded-full shadow-lg"
                  >
                    <Sparkles size={24} />
                  </motion.div>
                </motion.div>
                
                <motion.h1 
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="text-6xl md:text-8xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 mb-4 drop-shadow-sm pb-2"
                >
                  Happy Birthday <br/><span className="text-pink-500">Rutvi!</span>
                </motion.h1>

                <div className="flex flex-wrap justify-center gap-4 mt-8">
                  <Button 
                    className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white rounded-full px-8 py-6 text-lg font-bold shadow-lg transform transition hover:scale-105"
                    onClick={getNewCompliment}
                  >
                    <Wand2 className="mr-2" /> Reveal a Magic Wish
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="border-purple-300 text-purple-600 rounded-full px-8 py-6 text-lg font-bold bg-white/50 backdrop-blur-sm hover:bg-purple-50 transform transition hover:scale-105"
                    onClick={() => setShowMessage(!showMessage)}
                  >
                    <MessageCircle className="mr-2" /> {showMessage ? "Close Note" : "Read My Note"}
                  </Button>
                </div>

                <AnimatePresence>
                  {compliment && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="mt-8 p-4 bg-white/90 backdrop-blur shadow-inner rounded-2xl border-2 border-pink-100 max-w-sm mx-auto"
                    >
                      <p className="text-xl font-heading text-pink-600">{compliment}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </section>

            {/* Rest of the components... */}
            <AnimatePresence>
              {showMessage && (
                <motion.section 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 relative z-10 overflow-hidden"
                >
                  <div className="max-w-4xl mx-auto py-10">
                    <Card className="bg-white/80 backdrop-blur-md border-pink-100 shadow-2xl">
                      <CardContent className="p-8 md:p-12 text-center">
                        <PartyPopper className="inline-block text-pink-400 mb-6 w-12 h-12" />
                        <h2 className="text-4xl font-heading text-purple-600 mb-6">Dear Rutvi,</h2>
                        <p className="text-lg md:text-xl leading-relaxed text-gray-600 mb-8 font-medium">
                          "I wanted to make this digital space as beautiful as you are. 
                          You're not just a year older, you're a year more amazing. 
                          Thank you for being such an incredible person. Let's make this 
                          birthday the start of your best chapter yet!"
                        </p>
                        <div className="flex justify-center gap-4">
                          <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 1 }}>
                            <Star className="text-yellow-400 w-8 h-8" fill="currentColor" />
                          </motion.div>
                          <motion.div whileHover={{ scale: 1.5 }} transition={{ type: "spring" }}>
                            <Heart className="text-pink-400 w-8 h-8" fill="currentColor" />
                          </motion.div>
                          <motion.div whileHover={{ rotate: -360 }} transition={{ duration: 1 }}>
                            <Star className="text-purple-400 w-8 h-8" fill="currentColor" />
                          </motion.div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>

            <section className="py-20 px-4 relative z-10">
              <div className="text-center mb-16">
                <h2 className="text-5xl font-heading text-pink-500 mb-2">Memory Lane</h2>
                <p className="text-purple-400 font-medium">Hover over the polaroids to see!</p>
              </div>
              
              <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-4">
                {memories.map((memory, index) => (
                  <motion.div
                    key={memory.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                    className={`relative aspect-[3/4] ${memory.color} rounded-xl shadow-lg p-4 pb-12 flex flex-col items-center justify-center transform ${memory.rotate} transition-all duration-300 cursor-pointer border-4 border-white group`}
                  >
                    <div className="w-full h-full bg-white/50 rounded-lg flex items-center justify-center overflow-hidden relative">
                      <span className="text-6xl group-hover:scale-125 transition-transform duration-500">{memory.emoji}</span>
                      <div className="absolute inset-0 bg-pink-400/0 group-hover:bg-pink-400/10 transition-colors" />
                    </div>
                    <div className="absolute bottom-4 font-heading text-xl text-purple-700">
                      {memory.caption}
                    </div>
                    <div className="absolute -top-3 bg-white/40 backdrop-blur-sm w-24 h-6 rotate-3 rounded-sm shadow-sm flex items-center justify-center">
                      <Camera size={12} className="text-pink-300" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="py-32 px-4 relative z-10 flex flex-col items-center justify-center text-center">
              <AnimatePresence mode="wait">
                {!giftOpened ? (
                  <motion.div
                    key="closed-gift"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="cursor-pointer group"
                    onClick={() => {
                      setGiftOpened(true);
                      setIsSparkling(true);
                      setTimeout(() => setIsSparkling(false), 2000);
                    }}
                  >
                    <motion.div
                      animate={{ 
                        rotate: [-2, 2, -2],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="bg-white p-10 rounded-full shadow-2xl shadow-pink-200/50 mb-8 border-4 border-pink-100 group-hover:border-pink-300 transition-colors"
                    >
                      <Gift size={100} className="text-pink-500" />
                    </motion.div>
                    <div className="flex items-center justify-center gap-2 text-2xl font-heading text-purple-600">
                      <Sparkles className="text-yellow-400" />
                      <p className="animate-pulse">Open Your Special Gift!</p>
                      <Sparkles className="text-yellow-400" />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="opened-gift"
                    initial={{ scale: 0, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="bg-white/95 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] shadow-2xl border-4 border-pink-200 max-w-xl mx-auto relative"
                  >
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-pink-500 text-white px-6 py-2 rounded-full font-heading text-xl shadow-lg">
                      Surprise! 🎊
                    </div>
                    
                    <h3 className="text-4xl font-heading text-pink-500 mb-6">A Million Birthday Hugs!</h3>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      You're officially the birthday queen! 👑 <br/>
                      May your year be filled with as much joy as you give to everyone around you. 
                      Keep being your amazing self, Rutvi!
                    </p>
                    
                    <div className="flex flex-col gap-4">
                      <Button 
                        className="bg-pink-400 hover:bg-pink-500 text-white rounded-full px-10 py-7 text-xl font-bold shadow-lg shadow-pink-200 w-full"
                        onClick={() => {
                          addFloatingHeart();
                          addFloatingHeart();
                          addFloatingHeart();
                        }}
                      >
                        Click for Extra Love! 💖
                      </Button>
                      
                      <Button 
                        variant="ghost"
                        className="text-gray-400 hover:text-pink-400"
                        onClick={() => setGiftOpened(false)}
                      >
                        Close & Open again? ✨
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            <footer className="py-12 text-center text-purple-300 font-medium relative z-10">
              <motion.div 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="mb-2"
              >
                <Heart size={20} className="inline mr-2" fill="currentColor" />
                <Heart size={20} className="inline mr-2" fill="currentColor" />
                <Heart size={20} className="inline mr-2" fill="currentColor" />
              </motion.div>
              <p className="font-heading text-lg">Made with infinite love for Rutvi</p>
              <p className="text-sm mt-2">© 2026 Birthday Magic Inc.</p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
