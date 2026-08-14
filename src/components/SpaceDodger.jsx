import { useEffect, useRef, useState } from "react";

export default function SpaceDodger({ onExit }) {
  const gameRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const [playerX, setPlayerX] = useState(50);
  const [asteroids, setAsteroids] = useState([]);

  const keys = useRef({
    left: false,
    right: false,
  });

  const animationRef = useRef();
  const lastTime = useRef(0);
  const spawnTimer = useRef(0);

  /* =========================================
     KEYBOARD
  ========================================= */

  useEffect(() => {
    const down = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        keys.current.left = true;
      }

      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        keys.current.right = true;
      }

      if (
        e.key === " " &&
        !playing &&
        !gameOver
      ) {
        startGame();
      }
    };

    const up = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        keys.current.left = false;
      }

      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        keys.current.right = false;
      }
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [playing, gameOver]);

  /* =========================================
     GAME LOOP
  ========================================= */

  useEffect(() => {
    if (!playing) return;

    const loop = (time) => {
      if (!lastTime.current) {
        lastTime.current = time;
      }

      const delta = time - lastTime.current;
      lastTime.current = time;

      /* PLAYER */

      setPlayerX((current) => {
        let next = current;

        if (keys.current.left) {
          next -= delta * 0.045;
        }

        if (keys.current.right) {
          next += delta * 0.045;
        }

        return Math.max(7, Math.min(93, next));
      });

      /* SPAWN */

      spawnTimer.current += delta;

      const spawnRate = Math.max(
        350,
        850 - score * 2
      );

      if (spawnTimer.current > spawnRate) {
        spawnTimer.current = 0;

        setAsteroids((current) => [
          ...current,
          {
            id: `${Date.now()}-${Math.random()}`,
            x: 8 + Math.random() * 84,
            y: -8,
            speed: 0.025 + Math.random() * 0.025,
            size: 3 + Math.random() * 3,
          },
        ]);
      }

      /* ASTEROIDS */

      setAsteroids((current) => {
        const next = [];

        for (const asteroid of current) {
          const newY =
            asteroid.y +
            asteroid.speed * delta;

          /* COLLISION */

          const horizontal =
            Math.abs(asteroid.x - playerX);

          const vertical =
            Math.abs(newY - 88);

          if (
            horizontal < asteroid.size + 4 &&
            vertical < asteroid.size + 5
          ) {
            setPlaying(false);
            setGameOver(true);
            return current;
          }

          if (newY < 108) {
            next.push({
              ...asteroid,
              y: newY,
            });
          }
        }

        return next;
      });

      setScore((current) =>
        current + delta * 0.01
      );

      animationRef.current =
        requestAnimationFrame(loop);
    };

    animationRef.current =
      requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(
        animationRef.current
      );
    };
  }, [playing, playerX, score]);

  /* =========================================
     START
  ========================================= */

  function startGame() {
    setScore(0);
    setPlayerX(50);
    setAsteroids([]);
    setGameOver(false);

    lastTime.current = 0;
    spawnTimer.current = 0;

    setPlaying(true);
  }

  /* =========================================
     EXIT
  ========================================= */

  function exitGame() {
    setPlaying(false);
    setGameOver(false);
    setAsteroids([]);
    onExit?.();
  }

  /* =========================================
     RENDER
  ========================================= */

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">

      <div
        ref={gameRef}
        className="
          relative
          w-[min(900px,92vw)]
          h-[min(650px,84vh)]
          overflow-hidden
          rounded-3xl
          border
          border-violet-400/30
          bg-[#070312]/95
          shadow-[0_0_80px_rgba(124,58,237,0.15)]
        "
      >

        {/* =================================
            GRID
        ================================= */}

        <div
          className="
            absolute
            inset-0
            opacity-20
            bg-[linear-gradient(rgba(139,92,246,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,.12)_1px,transparent_1px)]
            bg-[size:40px_40px]
          "
        />

        {/* =================================
            HEADER
        ================================= */}

        <div className="absolute top-5 left-6 right-6 flex items-center justify-between z-20">

          <div>
            <div className="text-[8px] tracking-[0.45em] text-violet-300/40">
              TND // ARCADE
            </div>

            <div className="mt-1 text-lg tracking-[0.2em] text-white/80">
              SPACE DODGER
            </div>
          </div>

          <div className="text-right">

            <div className="text-[7px] tracking-[0.35em] text-white/30">
              SCORE
            </div>

            <div className="text-xl font-mono text-violet-300">
              {Math.floor(score)
                .toString()
                .padStart(5, "0")}
            </div>

          </div>

        </div>

        {/* =================================
            PLAY AREA
        ================================= */}

        <div className="absolute inset-0">

          {/* ASTEROIDS */}

          {asteroids.map((asteroid) => (
            <div
              key={asteroid.id}
              className="
                absolute
                rounded-full
                bg-gradient-to-br
                from-white/70
                via-violet-300/40
                to-violet-700/20
                shadow-[0_0_15px_rgba(139,92,246,.3)]
              "
              style={{
                left: `${asteroid.x}%`,
                top: `${asteroid.y}%`,
                width: `${asteroid.size * 2}px`,
                height: `${asteroid.size * 2}px`,
                transform:
                  "translate(-50%, -50%)",
              }}
            />
          ))}

          {/* PLAYER */}

          <div
            className="
              absolute
              bottom-[8%]
              text-4xl
              transition-none
              drop-shadow-[0_0_15px_rgba(139,92,246,.8)]
            "
            style={{
              left: `${playerX}%`,
              transform: "translateX(-50%)",
            }}
          >
            🚀
          </div>

        </div>

        {/* =================================
            START SCREEN
        ================================= */}

        {!playing && !gameOver && (
          <div className="absolute inset-0 z-30 flex items-center justify-center">

            <div className="text-center">

              <div className="text-6xl mb-5">
                🚀
              </div>

              <div className="text-[8px] tracking-[0.5em] text-violet-300/40">
                PRIMARY MISSION
              </div>

              <h2 className="mt-3 text-4xl tracking-[0.12em] text-white/90">
                SPACE DODGER
              </h2>

              <p className="mt-3 text-sm text-white/35">
                Dodge the void. Survive as long
                as possible.
              </p>

              <button
                onClick={startGame}
                className="
                  pointer-events-auto
                  mt-7
                  rounded-full
                  border
                  border-violet-400/40
                  px-8
                  py-3
                  text-[9px]
                  tracking-[0.3em]
                  text-violet-200
                  transition-all
                  duration-300
                  hover:border-violet-300
                  hover:bg-violet-500/10
                  hover:shadow-[0_0_30px_rgba(139,92,246,.25)]
                "
              >
                START MISSION →
              </button>

            </div>

          </div>
        )}

        {/* =================================
            GAME OVER
        ================================= */}

        {gameOver && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/55 backdrop-blur-sm">

            <div className="text-center">

              <div className="text-[8px] tracking-[0.5em] text-red-300/50">
                MISSION FAILED
              </div>

              <h2 className="mt-3 text-4xl tracking-[0.15em] text-white">
                GAME OVER
              </h2>

              <div className="mt-5 text-xs tracking-[0.3em] text-white/40">
                FINAL SCORE
              </div>

              <div className="mt-2 text-3xl font-mono text-violet-300">
                {Math.floor(score)
                  .toString()
                  .padStart(5, "0")}
              </div>

              <div className="mt-8 flex justify-center gap-3">

                <button
                  onClick={startGame}
                  className="
                    pointer-events-auto
                    rounded-full
                    border
                    border-violet-400/40
                    px-6
                    py-3
                    text-[8px]
                    tracking-[0.25em]
                    text-violet-200
                    hover:bg-violet-500/10
                  "
                >
                  RETRY
                </button>

                <button
                  onClick={exitGame}
                  className="
                    pointer-events-auto
                    rounded-full
                    border
                    border-white/10
                    px-6
                    py-3
                    text-[8px]
                    tracking-[0.25em]
                    text-white/40
                    hover:text-white/70
                  "
                >
                  EXIT TO ARCADE
                </button>

              </div>

            </div>

          </div>
        )}

        {/* =================================
            CONTROLS
        ================================= */}

        <div className="absolute bottom-5 left-6 right-6 flex justify-between items-center z-20">

          <div className="text-[7px] tracking-[0.25em] text-white/20">
            A / D
            <span className="mx-2">•</span>
            ARROW KEYS
            <span className="mx-2">•</span>
            DODGE
          </div>

          <button
            onClick={exitGame}
            className="
              pointer-events-auto
              text-[7px]
              tracking-[0.3em]
              text-white/25
              hover:text-white/70
              transition-colors
            "
          >
            ESC / EXIT
          </button>

        </div>

      </div>

    </div>
  );
}