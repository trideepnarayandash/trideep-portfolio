import { useEffect, useRef, useState } from "react";

export default function IntroVideo({ onComplete }) {
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(true);

  const finishIntro = () => {
    setVisible(false);

    // Wait for the fade before removing the component
    setTimeout(() => {
      onComplete?.();
    }, 900);
  };

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const handleEnded = () => {
      finishIntro();
    };

    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div
      className={`
        fixed
        inset-0
        z-[99999]
        bg-black
        transition-opacity
        duration-900
        ease-in-out
        ${
          visible
            ? "opacity-100"
            : "opacity-0"
        }
      `}
    >
      <video
        ref={videoRef}
        src="/videos/intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
        "
      />
    </div>
  );
}