import { motion } from 'framer-motion';

export default function HoloCard({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`hologram-card ${className}`}
    >
      {children}
    </motion.div>
  );
}
