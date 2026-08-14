import { AnimatePresence, motion } from "framer-motion";

export default function TransitionScreen({
  visible,
  message = "ENTERING...",
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-7xl font-black tracking-[14px] text-white"
          >
            TND
          </motion.h1>

          <motion.p
            className="mt-6 text-gray-400 tracking-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {message}
          </motion.p>

          <motion.div
            className="mt-10 h-[2px] w-72 bg-purple-500 origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}