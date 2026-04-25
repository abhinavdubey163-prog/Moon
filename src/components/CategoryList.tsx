import { CATEGORIES } from '../constants';
import { motion } from 'motion/react';

export default function CategoryList() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide py-4">
      {CATEGORIES.map((cat, index) => (
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          key={cat.id}
          className="flex-shrink-0 flex flex-col items-center gap-2 group"
        >
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-4xl group-hover:bg-lunar-accent/20 group-hover:scale-110 transition-all border border-white/5 group-hover:border-lunar-accent/30">
            {cat.icon}
          </div>
          <span className="text-xs font-bold tracking-widest uppercase text-white/40 group-hover:text-lunar-accent transition-colors">
            {cat.name}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
