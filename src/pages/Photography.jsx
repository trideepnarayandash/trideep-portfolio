import { useEffect, useState } from "react";

const photos = [
  {
    image: "/photography/photo1.jpg",
    title: "Sunshine & Smiles",
    description: "A little sunshine, a little happiness.",
    camera: "SONY α6100",
    lens: "16–50mm",
    location: "ODISHA",
    instagram: "https://www.instagram.com/p/C7UqAkDyO9l/",
  },

  {
    image: "/photography/photo2.jpg",
    title: "Sometimes Fade, Sometimes Shade",
    description: "Finding beauty beneath the trees.",
    camera: "SONY α6100",
    lens: "16–50mm",
    location: "ODISHA",
    instagram: "https://www.instagram.com/p/C7d2e7KSPf0/",
  },

  {
    image: "/photography/photo3.jpg",
    title: "Just a Reminder",
    description: "Look up. There is always something beautiful above.",
    camera: "SONY α6100",
    lens: "16–50mm",
    location: "ODISHA",
    instagram: "https://www.instagram.com/p/C9umFSyyD3F/",
  },

  {
    image: "/photography/photo4.jpg",
    title: "Golden Hour Magic",
    description: "When the sky turns into a painting.",
    camera: "SONY α6100",
    lens: "16–50mm",
    location: "ODISHA",
    instagram: "https://www.instagram.com/p/DA_eqrcSgoW/",
  },

  {
    image: "/photography/photo5.jpg",
    title: "Behind Every Balloon",
    description: "There's a story waiting to be captured.",
    camera: "SONY α6100",
    lens: "55–210mm",
    location: "ODISHA",
    instagram: "https://www.instagram.com/p/DVzCXALkv7Q/",
  },

  {
    image: "/photography/photo6.jpg",
    title: "In the Glow of Faith",
    description: "Everything feels aligned.",
    camera: "SONY α6100",
    lens: "55–210mm",
    location: "ODISHA",
    instagram: "https://www.instagram.com/p/DXpEmi7kuvl/",
  },

  {
    image: "/photography/photo7.jpg",
    title: "JAGA Is Watching You",
    description: "POV — captured through my lens.",
    camera: "SONY α6100",
    lens: "55–210mm",
    location: "ODISHA",
    instagram: "https://www.instagram.com/p/Da3EH53Es7x/",
  },
];


/* =========================================================
   PHOTOGRAPHY PAGE
========================================================= */

export default function Photography({
  setCurrentPage,
}) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextPhoto = () => {
    setDirection(1);

    setCurrent((prev) =>
      prev === photos.length - 1 ? 0 : prev + 1
    );
  };

  const previousPhoto = () => {
    setDirection(-1);

    setCurrent((prev) =>
      prev === 0 ? photos.length - 1 : prev - 1
    );
  };


  /* =====================================================
     KEYBOARD NAVIGATION
  ===================================================== */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        nextPhoto();
      }

      if (event.key === "ArrowLeft") {
        previousPhoto();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);


  const previousIndex =
    current === 0
      ? photos.length - 1
      : current - 1;

  const nextIndex =
    current === photos.length - 1
      ? 0
      : current + 1;

  const photo = photos[current];


  return (
    <div
      className="
        absolute
        inset-0
        z-20
        overflow-hidden
        text-white
      "
    >

      {/* =================================================
          BACK TO HOME
      ================================================= */}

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

          hover:border-cyan-300/40
          hover:bg-cyan-400/10
          hover:text-white/90

          hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]
        "
      >
        <span
          className="
            text-sm
            text-cyan-300/60
          "
        >
          ←
        </span>

        HOME
      </button>


      {/* =================================================
          HEADER
      ================================================= */}

      <div
        className="
          absolute
          top-8
          left-0
          right-0
          text-center
          z-30
        "
      >

        <div
          className="
            text-[10px]
            tracking-[0.5em]
            text-cyan-300/50
          "
        >
          TND // VISUAL ARCHIVE
        </div>

        <h1
          className="
            mt-2
            text-5xl
            md:text-6xl
            font-light
            tracking-[0.18em]
            text-cyan-200
            drop-shadow-[0_0_18px_rgba(34,211,238,0.45)]
          "
        >
          PHOTOGRAPHY
        </h1>

        <div
          className="
            flex
            items-center
            justify-center
            gap-3
            mt-2
          "
        >

          <span className="w-12 h-[1px] bg-cyan-400/40" />

          <p
            className="
              text-[10px]
              tracking-[0.35em]
              text-cyan-100/45
            "
          >
            MOMENTS THROUGH MY LENS
          </p>

          <span className="w-12 h-[1px] bg-cyan-400/40" />

        </div>

      </div>


      {/* =================================================
          PHOTO STAGE
      ================================================= */}

      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          pt-20
        "
      >

        {/* PREVIOUS PHOTO */}

        <button
          onClick={previousPhoto}
          className="
            absolute
            left-[3%]
            lg:left-[8%]

            w-[180px]
            h-[270px]

            lg:w-[230px]
            lg:h-[330px]

            rounded-2xl
            overflow-hidden

            opacity-25
            blur-[4px]
            scale-90

            hover:opacity-40

            transition-all
            duration-500
          "
        >
          <img
            src={photos[previousIndex].image}
            alt=""
            className="w-full h-full object-cover"
          />
        </button>


        {/* NEXT PHOTO */}

        <button
          onClick={nextPhoto}
          className="
            absolute
            right-[3%]
            lg:right-[8%]

            w-[180px]
            h-[270px]

            lg:w-[230px]
            lg:h-[330px]

            rounded-2xl
            overflow-hidden

            opacity-25
            blur-[4px]
            scale-90

            hover:opacity-40

            transition-all
            duration-500
          "
        >
          <img
            src={photos[nextIndex].image}
            alt=""
            className="w-full h-full object-cover"
          />
        </button>


        {/* =================================================
            MAIN PHOTO
        ================================================= */}

        <div
          key={current}
          className={`
            relative
            z-10

            w-[min(65vw,680px)]
            h-[min(62vh,520px)]

            rounded-2xl
            overflow-hidden

            border
            border-cyan-300/30

            bg-black/40
            backdrop-blur-xl

            shadow-[0_0_80px_rgba(34,211,238,0.12)]

            ${
              direction > 0
                ? "animate-[slideRight_0.5s_ease]"
                : direction < 0
                ? "animate-[slideLeft_0.5s_ease]"
                : ""
            }
          `}
        >

          <img
            src={photo.image}
            alt={photo.title}
            className="
              absolute
              inset-0

              w-full
              h-full

              object-cover
            "
          />


          {/* CINEMATIC OVERLAY */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/80
              via-black/10
              to-black/5
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-cyan-400/5
              mix-blend-screen
            "
          />


          {/* =================================================
              TOP INFORMATION
          ================================================= */}

          <div
            className="
              absolute
              top-7
              left-10
              md:left-14
            "
          >
            <span
              className="
                text-[9px]
                tracking-[0.4em]
                text-cyan-200/70
              "
            >
              FRAME {String(current + 1).padStart(2, "0")}
            </span>
          </div>


          <div
            className="
              absolute
              top-7
              right-10
              md:right-14
            "
          >
            <span
              className="
                text-[9px]
                tracking-[0.2em]
                text-white/60
              "
            >
              @trideepnaryandash
            </span>
          </div>


          {/* =================================================
              PHOTO INFORMATION
          ================================================= */}

          <div
            className="
              absolute

              bottom-7
              left-7
              right-7

              md:bottom-9
              md:left-10
              md:right-10

              z-20
            "
          >

            <div
              className="
                text-[9px]
                tracking-[0.4em]
                text-cyan-300/80
              "
            >
              {photo.location}
            </div>


            <h2
              className="
                mt-2

                text-2xl
                md:text-3xl

                font-light
                tracking-wide

                max-w-[80%]

                text-white
              "
            >
              {photo.title}
            </h2>


            <p
              className="
                mt-2

                text-xs
                md:text-sm

                text-white/60

                max-w-[70%]

                leading-relaxed
              "
            >
              {photo.description}
            </p>

          </div>

        </div>

      </div>


      {/* =================================================
          CAMERA INFO
      ================================================= */}

      <div
        className="
          absolute
          bottom-[72px]
          left-0
          right-0

          flex
          justify-center
        "
      >

        <div
          className="
            flex
            items-center

            gap-8
            md:gap-14

            px-8
            py-3

            rounded-full

            border
            border-cyan-400/10

            bg-black/30
            backdrop-blur-md
          "
        >

          <div>

            <div
              className="
                text-[8px]
                tracking-[0.3em]
                text-cyan-300/50
              "
            >
              CAMERA
            </div>

            <div
              className="
                mt-1
                text-[10px]
                tracking-wider
                text-white/60
              "
            >
              {photo.camera}
            </div>

          </div>


          <div>

            <div
              className="
                text-[8px]
                tracking-[0.3em]
                text-cyan-300/50
              "
            >
              LENS
            </div>

            <div
              className="
                mt-1
                text-[10px]
                tracking-wider
                text-white/60
              "
            >
              {photo.lens}
            </div>

          </div>


          <div className="hidden md:block">

            <div
              className="
                text-[8px]
                tracking-[0.3em]
                text-cyan-300/50
              "
            >
              ARCHIVE
            </div>

            <div
              className="
                mt-1
                text-[10px]
                tracking-wider
                text-white/60
              "
            >
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}
            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          CONTROLS
      ================================================= */}

      <div
        className="
          absolute
          bottom-6
          left-0
          right-0

          flex
          items-center
          justify-center
          gap-6
        "
      >

        <button
          onClick={previousPhoto}
          className="
            w-9
            h-9

            rounded-full

            border
            border-cyan-400/25

            text-cyan-300

            hover:bg-cyan-400/10
            hover:border-cyan-300/60

            transition
          "
        >
          ←
        </button>


        <button
          onClick={() =>
            window.open(
              photo.instagram,
              "_blank",
              "noopener,noreferrer"
            )
          }
          className="
            px-5
            py-2

            rounded-full

            border
            border-cyan-400/20

            text-[9px]
            tracking-[0.25em]

            text-cyan-200/60

            hover:text-cyan-100
            hover:border-cyan-300/50

            transition
          "
        >
          VIEW ON INSTAGRAM
        </button>


        <button
          onClick={nextPhoto}
          className="
            w-9
            h-9

            rounded-full

            border
            border-cyan-400/25

            text-cyan-300

            hover:bg-cyan-400/10
            hover:border-cyan-300/60

            transition
          "
        >
          →
        </button>

      </div>


      {/* =================================================
          KEYBOARD HINT
      ================================================= */}

      <div
        className="
          absolute
          bottom-2
          left-5

          text-[7px]
          tracking-[0.3em]
          text-white/20
        "
      >
        ← → EXPLORE
      </div>

    </div>
  );
}