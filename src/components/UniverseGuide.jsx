import { useState } from "react";

const destinations = [
  {
    id: "projects",
    label: "PROJECTS",
    description: "Things I build",
  },
  {
    id: "photography",
    label: "PHOTOGRAPHY",
    description: "Moments I capture",
  },
  {
    id: "gaming",
    label: "GAMING",
    description: "Play. Compete. Explore.",
  },
  {
    id: "music",
    label: "MUSIC",
    description: "Sound & atmosphere",
  },
];

export default function UniverseGuide({
  setCurrentPage,
}) {
  const [hovered, setHovered] = useState(null);

  return (
    <div
      className="
        pointer-events-auto

        absolute
        bottom-[3.5vh]
        left-1/2

        z-30

        w-[86vw]
        max-w-[1100px]

        -translate-x-1/2
      "
    >

      {/* =========================================
          DISCOVER HINT
      ========================================= */}

      <div className="mb-7 flex flex-col items-center">

        <p
          className="
            text-[8px]
            tracking-[0.55em]
            text-white/30

            transition-all
            duration-500

            hover:text-violet-300/70
          "
        >
          HOVER TO DISCOVER
        </p>


        <div
          className="
            mt-3

            h-7
            w-px

            bg-gradient-to-b
            from-violet-400/40
            to-transparent

            animate-pulse
          "
        />

      </div>


      {/* =========================================
          PAGE GUIDE
      ========================================= */}

      <div
        className="
          border-t
          border-white/[0.08]

          pt-5
        "
      >

        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-4
          "
        >

          {destinations.map((item, index) => {

            const isHovered =
              hovered === item.id;

            return (
              <button
                key={item.id}

                type="button"

                onMouseEnter={() =>
                  setHovered(item.id)
                }

                onMouseLeave={() =>
                  setHovered(null)
                }

                onClick={() =>
                  setCurrentPage(item.id)
                }

                className={`
                  group

                  relative

                  px-5
                  py-2

                  text-left

                  transition-all
                  duration-500

                  ${
                    index !==
                    destinations.length - 1
                      ? "md:border-r md:border-white/[0.06]"
                      : ""
                  }
                `}
              >

                {/* TOP LABEL */}

                <div
                  className={`
                    text-[9px]

                    tracking-[0.32em]

                    transition-all
                    duration-300

                    ${
                      isHovered
                        ? "text-violet-300/90"
                        : "text-white/30"
                    }
                  `}
                >
                  {item.label}
                </div>


                {/* DESCRIPTION */}

                <div
                  className={`
                    mt-1

                    text-[10px]

                    tracking-wide

                    transition-all
                    duration-300

                    ${
                      isHovered
                        ? "text-white/60"
                        : "text-white/20"
                    }
                  `}
                >
                  {item.description}
                </div>


                {/* HOVER LINE */}

                <div
                  className={`
                    absolute
                    bottom-0
                    left-5

                    h-px

                    bg-violet-400/50

                    transition-all
                    duration-500

                    ${
                      isHovered
                        ? "w-10 opacity-100"
                        : "w-0 opacity-0"
                    }
                  `}
                />

              </button>
            );
          })}

        </div>

      </div>

    </div>
  );
}