export default function BackHome({ setCurrentPage }) {
  return (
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

          transition-transform
          duration-300

          group-hover:-translate-x-1
        "
      >
        ←
      </span>

      HOME
    </button>
  );
}