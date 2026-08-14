import SpaceDodger from "../components/SpaceDodger";
import { useState } from "react";

const portals = [
  {
    id: "space",
    icon: "🚀",
    title: "SPACE DODGER",
    subtitle: "SURVIVE THE VOID",
    accent: "violet",
    position: "left-[10%] top-[38%]",
  },
  {
    id: "reflex",
    icon: "⚡",
    title: "REFLEX",
    subtitle: "TEST YOUR SPEED",
    accent: "cyan",
    position: "right-[10%] top-[38%]",
  },
  {
    id: "target",
    icon: "🎯",
    title: "TARGET LOCK",
    subtitle: "PRECISION // ACCURACY",
    accent: "pink",
    position: "right-[18%] bottom-[18%]",
  },
];

export default function Gaming({ setCurrentPage }) {
  const [activePortal, setActivePortal] = useState(null);
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="absolute inset-0 z-20 pointer-events-none">

      {/* ========================= */}
      {/* BACK TO HOME */}
      {/* ========================= */}

      <button
        type="button"
        onClick={() => setCurrentPage("home")}
        className="
          pointer-events-auto

          fixed
          top-7
          left-7

          z-[100]

          flex
          items-center
          gap-3

          rounded-full

          border
          border-white/10

          bg-black/20
          backdrop-blur-md

          px-5
          py-2.5

          text-[9px]
          tracking-[0.35em]

          text-white/45

          transition-all
          duration-300

          hover:border-violet-400/40
          hover:bg-violet-500/10
          hover:text-white/90

          hover:shadow-[0_0_25px_rgba(139,92,246,0.18)]
        "
      >
        <span
          className="
            text-sm
            text-violet-300/60
          "
        >
          ←
        </span>

        HOME
      </button>


      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}

      <div className="absolute top-8 left-0 right-0 text-center">

        <div className="text-[8px] tracking-[0.55em] text-violet-300/50">
          TND // GAME SECTOR
        </div>

        <h1 className="mt-3 text-5xl md:text-6xl font-light tracking-[0.22em] text-white/90">
          GAME CORNER
        </h1>

        <div className="flex justify-center items-center gap-4 mt-3">

          <span className="w-10 h-px bg-violet-400/30" />

          <span className="text-[8px] tracking-[0.4em] text-violet-300/50">
            PLAY • COMPETE • ESCAPE
          </span>

          <span className="w-10 h-px bg-violet-400/30" />

        </div>

      </div>


      {/* ========================= */}
      {/* LEFT SYSTEM HUD */}
      {/* ========================= */}

      <div className="absolute left-8 top-1/2 -translate-y-1/2">

        <div className="text-[7px] tracking-[0.4em] text-violet-300/40">
          SYSTEM
        </div>

        <div className="mt-2 text-sm tracking-[0.25em] text-white/50">
          GAMING
        </div>

        <div className="mt-3 w-24 h-px bg-gradient-to-r from-violet-400/40 to-transparent" />

      </div>


      {/* ========================= */}
      {/* RIGHT STATUS HUD */}
      {/* ========================= */}

      <div className="absolute right-8 top-1/2 -translate-y-1/2 text-right">

        <div className="text-[7px] tracking-[0.4em] text-violet-300/40">
          STATUS
        </div>

        <div className="mt-2 text-sm tracking-[0.25em] text-white/50">
          ONLINE
        </div>

        <div className="mt-3 ml-auto w-24 h-px bg-gradient-to-l from-cyan-400/40 to-transparent" />

      </div>


      {/* ========================= */}
      {/* ARCADE PORTALS */}
      {/* ========================= */}

      {portals.map((portal) => {

        const isActive =
          activePortal === portal.id;

        const accentClasses = {
          violet: {
            border: "border-violet-400/30",
            glow: "group-hover:shadow-[0_0_35px_rgba(139,92,246,0.35)]",
            icon: "text-violet-300",
            line: "bg-violet-400/50",
          },

          cyan: {
            border: "border-cyan-400/30",
            glow: "group-hover:shadow-[0_0_35px_rgba(56,189,248,0.35)]",
            icon: "text-cyan-300",
            line: "bg-cyan-400/50",
          },

          pink: {
            border: "border-pink-400/30",
            glow: "group-hover:shadow-[0_0_35px_rgba(236,72,153,0.35)]",
            icon: "text-pink-300",
            line: "bg-pink-400/50",
          },
        };

        const style =
          accentClasses[portal.accent];

        return (
          <button
            key={portal.id}
            onMouseEnter={() =>
              setActivePortal(portal.id)
            }
            onMouseLeave={() =>
              setActivePortal(null)
            }
            onClick={() =>
              console.log(
                `${portal.title} selected`
              )
            }
            className={`
              pointer-events-auto
              group
              absolute
              ${portal.position}
              w-52
              md:w-60
              text-left
              transition-all
              duration-500
              ${isActive ? "-translate-y-2 scale-105" : ""}
            `}
          >

            {/* CONNECTOR LINE */}

            <div
              className={`
                absolute
                top-1/2
                ${
                  portal.id === "space"
                    ? "right-[-80px]"
                    : "left-[-80px]"
                }
                w-20
                h-px
                ${style.line}
                opacity-30
                group-hover:opacity-80
                transition-opacity
              `}
            />


            {/* PORTAL */}

            <div
              className={`
                relative
                overflow-hidden
                rounded-2xl
                border
                ${style.border}
                bg-black/25
                backdrop-blur-md
                px-5
                py-5
                transition-all
                duration-500
                ${style.glow}
              `}
            >

              {/* GRID */}

              <div
                className="
                  absolute
                  inset-0
                  opacity-[0.04]
                  bg-[linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)]
                  bg-[size:20px_20px]
                "
              />


              {/* CONTENT */}

              <div className="relative flex items-center gap-4">

                <div
                  className={`
                    text-3xl
                    transition-transform
                    duration-500
                    group-hover:scale-125
                    ${style.icon}
                  `}
                >
                  {portal.icon}
                </div>

                <div>

                  <div className="text-[8px] tracking-[0.35em] text-white/30">
                    ARCADE
                  </div>

                  <div className="mt-1 text-sm tracking-[0.18em] text-white/80">
                    {portal.title}
                  </div>

                  <div className="mt-1 text-[8px] tracking-[0.2em] text-white/35">
                    {portal.subtitle}
                  </div>

                </div>

              </div>


              {/* ENTER */}

              <div
                className="
                  relative
                  mt-4
                  flex
                  items-center
                  justify-between
                  border-t
                  border-white/5
                  pt-3
                "
              >

                <span className="text-[7px] tracking-[0.3em] text-white/25">
                  READY
                </span>

                <span
                  className={`
                    text-[7px]
                    tracking-[0.25em]
                    ${style.icon}
                    opacity-50
                    group-hover:opacity-100
                    transition-opacity
                  `}
                >
                  ENTER →
                </span>

              </div>

            </div>

          </button>
        );
      })}


      {/* ========================= */}
      {/* CENTER LABEL */}
      {/* ========================= */}

      <div
        className="
          absolute
          left-1/2
          top-[72%]
          -translate-x-1/2
          text-center
        "
      >

        <div className="text-[7px] tracking-[0.5em] text-white/20">
          TND GAMING CORE
        </div>

        <div className="mt-2 text-[8px] tracking-[0.35em] text-violet-300/30">
          SELECT AN ARCADE PORTAL
        </div>

      </div>


      {/* ========================= */}
      {/* BOTTOM HUD */}
      {/* ========================= */}

      <div className="absolute bottom-7 left-0 right-0 text-center">

        <span className="text-[7px] tracking-[0.45em] text-white/20">
          PLAY • COMPETE • REPEAT
        </span>

      </div>

    </div>
  );
}