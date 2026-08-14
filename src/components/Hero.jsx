import UniverseGuide from "./UniverseGuide";

export default function Hero({ setCurrentPage }) {
  return (
    <section className="absolute inset-0 z-10 pointer-events-none">

      <div
        className="
          absolute
          left-[3.2vw]
          top-[48%]
          -translate-y-1/2
          w-[min(680px,42vw)]
          pointer-events-none
        "
      >

        {/* EYEBROW */}
        <p
          className="
            text-purple-400
            tracking-[0.35em]
            uppercase
            text-xs
            md:text-sm
            mb-5
          "
        >
          Welcome To My Universe
        </p>


        {/* NAME */}
        <h1
          className="
            text-6xl
            md:text-7xl
            lg:text-[5.5rem]
            font-black
            leading-[0.9]
            tracking-[-0.04em]
            text-white
          "
        >
          TRIDEEP
        </h1>

        <h2
          className="
            text-5xl
            md:text-6xl
            lg:text-[4.5rem]
            font-light
            leading-[0.95]
            tracking-[-0.03em]
            text-purple-500
          "
        >
          NARAYAN DASH
        </h2>


        {/* DIVIDER */}
        <div
          className="
            mt-7
            h-px
            w-24
            bg-purple-400/40
          "
        />


        {/* ROLE */}
        <p
          className="
            mt-6
            text-base
            md:text-lg
            text-gray-300
            tracking-wide
          "
        >
          Developer • Photographer • AI Enthusiast
        </p>


        {/* DESCRIPTION */}
        <p
          className="
            mt-6
            max-w-[600px]
            text-base
            md:text-lg
            leading-[1.8]
            text-gray-400
          "
        >
          I build digital experiences that blend code,
          creativity and technology into something
          unforgettable.
        </p>


        {/* BUTTONS */}
        <div
          className="
            mt-9
            flex
            items-center
            gap-4
            w-max
            max-w-none
            pointer-events-auto
          "
        >

          {/* PROJECTS */}
          <button
            type="button"
            onClick={() => setCurrentPage("projects")}
            className="
              box-border
              flex
              h-[46px]
              w-[150px]
              shrink-0
              items-center
              justify-center
              overflow-hidden

              rounded-full
              bg-purple-600

              px-4
              py-0

              text-[14px]
              font-medium
              leading-none
              whitespace-nowrap
              text-white

              transition-all
              duration-300

              hover:bg-purple-500
              hover:scale-105
              hover:shadow-[0_0_30px_rgba(139,92,246,0.35)]
            "
          >
            Explore My Work
          </button>


          {/* ABOUT */}
          <button
            type="button"
            onClick={() => setCurrentPage("about")}
            className="
              box-border
              flex
              h-[46px]
              w-[140px]
              shrink-0
              items-center
              justify-center
              overflow-hidden

              rounded-full

              border
              border-white/20

              bg-transparent

              px-4
              py-0

              text-[14px]
              font-medium
              leading-none
              whitespace-nowrap
              text-white/90

              transition-all
              duration-300

              hover:border-purple-400/50
              hover:bg-purple-500/10
              hover:scale-105
            "
          >
            View My Story
          </button>

        </div>

      </div>
      <UniverseGuide
        setCurrentPage={setCurrentPage}
      />

    </section>
  );
}