import { motion } from "framer-motion";
import "./LoadingScreen.css";

export default function LoadingScreen({
  visible,
    message ,
  progress = 0,
}) {
  if (!visible) return null;

  return (
    <div className="loading-screen">

      <img
        src="/assets/loading-screen.png"
        className="loading-image"
        alt="Loading"
       
     />
      <p className="loading-text">
        {message}
        </p>

      <div className="progress-container">
        <motion.div
          className="progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            ease: "linear",
            duration: 0.15,
          }}
        />
      </div>

    </div>
  );
}