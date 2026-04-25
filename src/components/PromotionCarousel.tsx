import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { MOCK_PROMOTIONS } from '../constants';

export default function PromotionCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MOCK_PROMOTIONS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-3xl mb-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={MOCK_PROMOTIONS[currentIndex].id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <img 
            src={MOCK_PROMOTIONS[currentIndex].image} 
            alt={MOCK_PROMOTIONS[currentIndex].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white p-6 text-center">
            <h2 className="text-3xl font-black font-display mb-2">{MOCK_PROMOTIONS[currentIndex].title}</h2>
            <p className="text-lg font-bold text-lunar-accent tracking-widest uppercase">{MOCK_PROMOTIONS[currentIndex].offer}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
