import { useState, useEffect, useRef } from "react";

import Scene from "./scenes/Scene";
import Hero from "./components/Hero";

import About from "./pages/About";
import Projects from "./pages/Projects";
import Photography from "./pages/Photography";
import Gaming from "./pages/Gaming";
import Music from "./pages/Music";

import LoadingScreen from "./components/LoadingScreen";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [focusedObject, setFocusedObject] = useState(null);

  const [showTransition, setShowTransition] = useState(false);
  const [transitionMessage, setTransitionMessage] = useState("");
  const [progress, setProgress] = useState(0);

  const transitionLock = useRef(false);

  const [musicPlaying, setMusicPlaying] = useState(false);

  /* =====================================================
     LOADING PROGRESS
  ===================================================== */

  useEffect(() => {
    if (!showTransition) return;

    let value = 0;

    const interval = setInterval(() => {
      value += 2;

      if (value >= 100) {
        value = 100;
        clearInterval(interval);
      }

      setProgress(value);
    }, 36);

    return () => clearInterval(interval);
  }, [showTransition]);


  /* =====================================================
     RETURN TO HOME
  ===================================================== */

  const returnToHome = () => {
    setCurrentPage("home");
    setFocusedObject(null);
  };


  /* =====================================================
     CAMERA TRANSITION
  ===================================================== */

  const handleCameraComplete = (page) => {
    if (transitionLock.current) return;

    transitionLock.current = true;

    const messages = {
      projects: "ENTERING PROJECTS",
      photography: "ENTERING PHOTOGRAPHY",
      gaming: "ENTERING GAMING",
      music: "ENTERING MUSIC",
      about: "ENTERING ABOUT",
    };

    setTransitionMessage(
      messages[page] || "ENTERING"
    );

    setProgress(0);
    setShowTransition(true);

    setTimeout(() => {
      setCurrentPage(page);
      setFocusedObject(null);

      setTimeout(() => {
        setShowTransition(false);
        transitionLock.current = false;
      }, 100);

    }, 1800);
  };


  /* =====================================================
     MAIN
  ===================================================== */

  return (
    <main className="relative w-screen h-screen overflow-hidden">

      {/* =================================================
          3D SCENE
      ================================================= */}

      <Scene
        currentPage={currentPage}
        focusedObject={focusedObject}
        setFocusedObject={setFocusedObject}
        musicPlaying={musicPlaying}
        onCameraComplete={handleCameraComplete}
      />


      {/* =================================================
          HOME
      ================================================= */}

      {currentPage === "home" && (
        <Hero setCurrentPage={setCurrentPage} />
      )}


      {/* =================================================
          ABOUT
          
          Intro video will be handled INSIDE About.jsx.
      ================================================= */}

      {currentPage === "about" && (
        <About
          setCurrentPage={setCurrentPage}
        />
      )}


      {/* =================================================
          PROJECTS
      ================================================= */}

      {currentPage === "projects" && (
        <Projects
          setCurrentPage={setCurrentPage}
        />
      )}


      {/* =================================================
          PHOTOGRAPHY
      ================================================= */}

      {currentPage === "photography" && (
        <Photography
          setCurrentPage={setCurrentPage}
        />
      )}


      {/* =================================================
          GAMING
      ================================================= */}

      {currentPage === "gaming" && (
        <Gaming
          onExit={returnToHome}
          setCurrentPage={setCurrentPage}
        />
      )}


      {/* =================================================
          MUSIC
      ================================================= */}

      {currentPage === "music" && (
        <Music
          setCurrentPage={setCurrentPage}
          onPlayingChange={setMusicPlaying}
        />
      )}


      {/* =================================================
          PAGE TRANSITION
      ================================================= */}

      <LoadingScreen
        visible={showTransition}
        message={transitionMessage}
        progress={progress}
      />

    </main>
  );
}