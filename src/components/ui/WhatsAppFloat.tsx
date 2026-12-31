import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { buildWhatsAppUrl } from '@/config/brand';

export function WhatsAppFloat() {
  const prefersReduced = useReducedMotion();
  return (
    <motion.a
      href={buildWhatsAppUrl('Hi driPtee Studio! I need help choosing a handcrafted piece.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with driPtee Studio on WhatsApp"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.45 }}
      whileHover={prefersReduced ? undefined : { scale: 1.07 }}
      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
      className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-[var(--color-pink)] px-4 py-3 text-xs font-semibold text-[#fffdf9] shadow-[0_10px_28px_rgba(237,17,98,0.34)] transition-colors hover:bg-[var(--color-orange)]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Studio Concierge</span>
    </motion.a>
  );
}
