import { useEffect, useRef, useState } from "react";
import IntroVideo from "../components/IntroVideo";

/* =========================================================
   REVEAL HOOK
========================================================= */

function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}


/* =========================================================
   SMALL CHAPTER NUMBER
========================================================= */

function ChapterMeta({ number, label, visible, align = "left" }) {
  return (
    <div
      className={`
        flex
        items-center
        gap-4

        ${
          align === "right"
            ? "justify-end"
            : "justify-start"
        }

        transition-all
        duration-700
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }
      `}
    >
      <span className="text-[11px] tracking-[0.35em] text-violet-300/60">
        {number}
      </span>

      <span className="h-px w-12 bg-violet-400/25" />

      <span className="text-[8px] tracking-[0.5em] text-white/25">
        {label}
      </span>
    </div>
  );
}


/* =========================================================
   ESSAY TEXT
========================================================= */

function EssayText({
  children,
  visible,
  align = "left",
}) {
  return (
    <p
      className={`
        mt-9

        text-lg
        leading-[2]
        tracking-[0.01em]

        text-white/45

        md:text-xl
        lg:text-[21px]

        ${
          align === "right"
            ? "text-right"
            : "text-left"
        }

        transition-all
        duration-[1200ms]
        delay-300
        ease-[cubic-bezier(.16,1,.3,1)]

        ${
          visible
            ? "translate-y-0 opacity-100 blur-0"
            : "translate-y-12 opacity-0 blur-[6px]"
        }
      `}
    >
      {children}
    </p>
  );
}


/* =========================================================
   ABOUT PAGE
========================================================= */

export default function About({
  setCurrentPage,
}) {
  const [showIntro, setShowIntro] = useState(true);
  const [started, setStarted] = useState(false);

  const profileImage =
    "/images/profile.jpg";


  /* =====================================================
     START AFTER VIDEO
  ===================================================== */

  useEffect(() => {
    if (showIntro) return;

    const timer = setTimeout(() => {
      setStarted(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [showIntro]);

  /* =====================================================
        KEYBOARD ARROW SCROLL
      ===================================================== */

      useEffect(() => {
        if (showIntro) return;

        const handleKeyDown = (event) => {
          // Don't interfere with typing
          const target = event.target;

          if (
            target instanceof HTMLInputElement ||
            target instanceof HTMLTextAreaElement ||
            target instanceof HTMLSelectElement ||
            target?.isContentEditable
          ) {
            return;
          }

          // Find the About page scroll container
          const page = document.querySelector(".about-page");

          if (!page) return;

          if (event.key === "ArrowDown") {
            event.preventDefault();

            page.scrollBy({
              top: window.innerHeight * 0.85,
              left: 0,
              behavior: "smooth",
            });
          }

          if (event.key === "ArrowUp") {
            event.preventDefault();

            page.scrollBy({
              top: -window.innerHeight * 0.85,
              left: 0,
              behavior: "smooth",
            });
          }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
          window.removeEventListener("keydown", handleKeyDown);
        };
      }, [showIntro]);
  /* =====================================================
     SCROLL NAVIGATION
  ===================================================== */

  const scrollTo = (id) => {
    const element =
      document.getElementById(id);

    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };


  /* =====================================================
     INTRO VIDEO
  ===================================================== */

  if (showIntro) {
    return (
      <IntroVideo
        onComplete={() => {
          setShowIntro(false);
        }}
      />
    );
  }


  return (
    <div
      className="
        about-page
        absolute
        inset-0
        z-20

        overflow-y-auto
        overflow-x-hidden

        scroll-smooth
      "
    >

      {/* =================================================
          00 — OPENING
      ================================================= */}

      <section
        className="
          relative
          min-h-screen
          w-full

          px-6
          sm:px-10
          md:px-[6vw]
          lg:px-[8vw]
          py-24
        "
      >

        <div
          className="
            relative
            mx-auto
            flex
            min-h-[calc(100vh-12rem)]
            w-full
            max-w-[1440px]
            items-center
          "
        >

          {/* LEFT INTRO */}

          <div
            className={`
              relative
              z-10
              w-full
              max-w-[760px]

              transition-all
              duration-[1400ms]
              ease-out

              ${
                started
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-12 opacity-0"
              }
            `}
          >

            <div
              className="
                text-[10px]
                tracking-[0.65em]
                text-violet-300/50
              "
            >
              TND // ABOUT
            </div>

            <h1
              className="
                mt-7

                text-6xl
                font-light
                leading-[0.94]
                tracking-[-0.045em]

                text-white/90

                md:text-7xl
                lg:text-8xl
              "
            >
              The person
              <br />
              behind
              <br />

              <span className="text-violet-300/75">
                the creation.
              </span>
            </h1>

            <div
              className="
                mt-10
                h-px
                w-24
                bg-violet-400/35
              "
            />

            <p
              className="
                mt-8

                max-w-[650px]

                text-xl
                leading-[1.9]
                tracking-wide

                text-white/40

                md:text-2xl
              "
            >
              A developer by curiosity,
              a photographer by instinct,
              and someone who is still trying
              to figure out what happens when
              technology and creativity collide.
            </p>

            <button
              onClick={() =>
                scrollTo("about-01")
              }
              className="
                mt-10

                text-[9px]
                tracking-[0.4em]

                text-white/20

                transition-all
                duration-300

                hover:text-violet-300/70
              "
            >
              SCROLL TO EXPLORE
              <span className="ml-3 text-violet-300/50">
                ↓
              </span>
            </button>

          </div>


          {/* RIGHT PROFILE */}

          <div
            className={`
              absolute
              right-[3vw]
              top-1/2

              hidden

              -translate-y-1/2

              lg:block

              transition-all
              duration-[1700ms]
              ease-[cubic-bezier(.16,1,.3,1)]

              ${
                started
                  ? "translate-x-0 opacity-100"
                  : "translate-x-[35vw] opacity-0"
              }
            `}
          >

            <div className="relative">

              <div
                className="
                  absolute
                  left-1/2
                  top-1/2

                  h-[480px]
                  w-[360px]

                  -translate-x-1/2
                  -translate-y-1/2

                  rounded-full

                  bg-violet-500/[0.045]

                  blur-[110px]
                "
              />

              <img
                src={profileImage}
                alt="Trideep Narayan Dash"
                className="
                  relative

                  h-[500px]
                  w-[370px]

                  object-cover
                  object-center

                  opacity-90

                  [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]
                "
              />

              <div
                className="
                  absolute
                  bottom-12
                  left-0

                  text-[8px]
                  tracking-[0.45em]

                  text-white/25
                "
              >
                TRIDEEP // 001
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          01 — LEFT STORY / RIGHT GIANT NUMBER
      ================================================= */}

      <section
        id="about-01"
        className="
          relative
          min-h-screen
          w-full
          px-6
          sm:px-10
          md:px-[6vw]
          lg:px-[8vw]
          py-32
        "
      >

        <div
          className="
            relative
            mx-auto
            flex
            min-h-[70vh]
            w-full
            max-w-[1440px]
            items-center
          "
        >

          <Chapter01 />

        </div>

      </section>


      {/* =================================================
          02 — RIGHT STORY / LEFT NUMBER
      ================================================= */}

      <section
        id="about-02"
        className="
          relative
          min-h-screen
          w-full
          px-6
          sm:px-10
          md:px-[6vw]
          lg:px-[8vw]
          py-32
        "
      >

        <div
          className="
            relative
            mx-auto
            flex
            min-h-[70vh]
            w-full
            max-w-[1440px]
            items-center
          "
        >

          <Chapter02 />

        </div>

      </section>


      {/* =================================================
          03 — CENTER STATEMENT
      ================================================= */}

      <section
        id="about-03"
        className="
          relative
          flex
          min-h-screen
          w-full
          items-center
          px-6
          sm:px-10
          md:px-[6vw]
          lg:px-[8vw]
          py-32
        "
      >

        <Chapter03 />

      </section>


      {/* =================================================
          04 — LEFT STORY / RIGHT VISUAL
      ================================================= */}

      <section
        id="about-04"
        className="
          relative
          min-h-screen
          w-full
          px-6
          sm:px-10
          md:px-[6vw]
          lg:px-[8vw]
          py-32
        "
      >

        <div
          className="
            relative
            mx-auto
            flex
            min-h-[70vh]
            w-full
            max-w-[1440px]
            items-center
          "
        >

          <Chapter04 />

        </div>

      </section>


      {/* =================================================
          05 — RIGHT STORY / LEFT NUMBER
      ================================================= */}

      <section
        id="about-05"
        className="
          relative
          min-h-screen
          w-full
          px-6
          sm:px-10
          md:px-[6vw]
          lg:px-[8vw]
          py-32
        "
      >

        <div
          className="
            relative
            mx-auto
            flex
            min-h-[70vh]
            w-full
            max-w-[1440px]
            items-center
          "
        >

          <Chapter05 />

        </div>

      </section>


      {/* =================================================
          06 — FINAL STATEMENT
      ================================================= */}

      <section
        id="about-06"
        className="
          relative
          flex
          min-h-screen
          w-full
          items-center
          px-6
          sm:px-10
          md:px-[6vw]
          lg:px-[8vw]
          py-32
        "
      >

        <Chapter06 />

      </section>


      {/* =================================================
          CONTACT
      ================================================= */}

      <ContactSection
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}


/* =========================================================
   CHAPTER 01
========================================================= */

function Chapter01() {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className="
        relative
        w-full
      "
    >

      {/* GIANT NUMBER */}

      <div
        className={`
          pointer-events-none
          absolute
          right-[2vw]
          top-1/2

          hidden
          -translate-y-1/2

          text-[18rem]
          font-light
          leading-none

          text-white/[0.025]

          transition-all
          duration-[1400ms]

          lg:block

          ${
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-20 opacity-0"
          }
        `}
      >
        01
      </div>


      {/* CONTENT */}

      <div
        className={`
          relative
          z-10

          w-full
          max-w-[720px]

          transition-all
          duration-[1200ms]
          ease-out

          ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-20 opacity-0"
          }
        `}
      >

        <ChapterMeta
          number="01"
          label="A LITTLE ABOUT ME"
          visible={visible}
        />

        <h2
          className="
            mt-8

            text-5xl
            font-light
            leading-[1.03]
            tracking-[-0.04em]

            text-white/90

            md:text-7xl
          "
        >
          I'm someone who
          <br />
          likes to make
          <span className="text-violet-300/75">
            {" "}things.
          </span>
        </h2>

        <EssayText visible={visible}>
          I'm Trideep Narayan Dash. I'm a
          developer, photographer, and AI
          enthusiast, but those titles only
          describe a small part of who I am.
          What really interests me is the
          process of taking an idea that
          exists only in my head and slowly
          turning it into something real.
          Sometimes that means writing code.
          Sometimes it means picking up a
          camera. Sometimes it means
          experimenting with an idea that
          probably makes no sense at first.
          I enjoy that process of figuring
          things out.
        </EssayText>

      </div>

    </div>
  );
}


/* =========================================================
   CHAPTER 02
========================================================= */

function Chapter02() {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className="
        relative
        flex
        w-full
        justify-end
      "
    >

      {/* LEFT GIANT NUMBER */}

      <div
        className={`
          pointer-events-none

          absolute
          left-[1vw]
          top-1/2

          hidden
          -translate-y-1/2

          text-[18rem]
          font-light
          leading-none

          text-white/[0.025]

          transition-all
          duration-[1400ms]

          lg:block

          ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-20 opacity-0"
          }
        `}
      >
        02
      </div>


      {/* RIGHT CONTENT */}

      <div
        className={`
          relative
          z-10

          w-full
          max-w-[720px]

          transition-all
          duration-[1300ms]
          ease-out

          ${
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-20 opacity-0"
          }
        `}
      >

        <ChapterMeta
          number="02"
          label="BEYOND CODE"
          visible={visible}
          align="right"
        />

        <h2
          className="
            mt-8

            text-right

            text-5xl
            font-light
            leading-[1.03]
            tracking-[-0.04em]

            text-white/90

            md:text-7xl
          "
        >
          Technology is
          <br />
          only one part
          <br />
          <span className="text-violet-300/75">
            of the story.
          </span>
        </h2>

        <EssayText
          visible={visible}
          align="right"
        >
          I've always found it difficult
          to stay inside a single creative
          box. Development gives me the
          ability to build things, but
          photography and cinematography
          taught me to look at things
          differently. A camera makes me
          pay attention to light, composition,
          movement and moments that disappear
          almost as quickly as they arrive.
          That way of seeing the world
          influences the way I approach
          technology too. I don't just want
          something to work. I want it to
          feel like something.
        </EssayText>

      </div>

    </div>
  );
}


/* =========================================================
   CHAPTER 03
========================================================= */

function Chapter03() {
  const [ref, visible] = useReveal(0.3);

  return (
    <div
      ref={ref}
      className="
        mx-auto
        w-full
        max-w-[1050px]
        text-center
      "
    >

      <div
        className={`
          transition-all
          duration-[1000ms]

          ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }
        `}
      >

        <ChapterMeta
          number="03"
          label="WHY I BUILD"
          visible={visible}
          align="left"
        />

      </div>

      <h2
        className={`
          mt-10

          text-6xl
          font-light
          leading-[0.98]
          tracking-[-0.05em]

          text-white/90

          md:text-8xl

          transition-all
          duration-[1300ms]
          delay-200

          ${
            visible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-16 scale-[0.96] opacity-0"
          }
        `}
      >
        I want my work
        <br />
        <span className="text-violet-300/75">
          to feel alive.
        </span>
      </h2>

      <p
        className={`
          mx-auto
          mt-12

          max-w-[800px]

          text-xl
          leading-[2]

          text-white/40

          md:text-2xl

          transition-all
          duration-[1300ms]
          delay-400

          ${
            visible
              ? "translate-y-0 opacity-100 blur-0"
              : "translate-y-16 opacity-0 blur-[6px]"
          }
        `}
      >
        For me, building a website or an
        application isn't only about arranging
        buttons and making features function.
        I enjoy the details that make an
        experience memorable. Motion,
        atmosphere, interaction, sound,
        visual hierarchy and the feeling a
        person gets while using something
        all matter to me.
      </p>

      <div
        className={`
          mx-auto
          mt-12
          h-px
          bg-violet-400/30

          transition-all
          duration-[1200ms]
          delay-700

          ${
            visible
              ? "w-32 opacity-100"
              : "w-0 opacity-0"
          }
        `}
      />

    </div>
  );
}


/* =========================================================
   CHAPTER 04
========================================================= */

function Chapter04() {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className="
        relative
        flex
        w-full
        items-center
      "
    >

      {/* LEFT CONTENT */}

      <div
        className={`
          relative
          z-10

          w-full
          max-w-[720px]

          transition-all
          duration-[1300ms]

          ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-20 opacity-0"
          }
        `}
      >

        <ChapterMeta
          number="04"
          label="CURIOUS ABOUT AI"
          visible={visible}
        />

        <h2
          className="
            mt-8

            text-5xl
            font-light
            leading-[1.03]
            tracking-[-0.04em]

            text-white/90

            md:text-7xl
          "
        >
          I'm fascinated
          <br />
          by what
          <br />
          <span className="text-violet-300/75">
            comes next.
          </span>
        </h2>

        <EssayText visible={visible}>
          Artificial intelligence is one of
          the areas I find most exciting
          because it changes the way we
          think about creating things. I'm
          interested not only in using AI
          as a tool, but in understanding
          how it can become part of products,
          creative workflows and everyday
          experiences. There is still so much
          to learn, and that uncertainty is
          part of what makes it interesting.
        </EssayText>

      </div>


      {/* RIGHT VISUAL WORD */}

      <div
        className={`
          pointer-events-none

          absolute
          right-[4vw]
          top-1/2

          hidden
          -translate-y-1/2

          lg:block

          transition-all
          duration-[1500ms]
          delay-300

          ${
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-24 opacity-0"
          }
        `}
      >

        <div
          className="
            text-[7rem]
            font-light
            leading-none
            tracking-[-0.08em]

            text-white/[0.035]

            [writing-mode:vertical-rl]
          "
        >
          INTELLIGENCE
        </div>

      </div>

    </div>
  );
}


/* =========================================================
   CHAPTER 05
========================================================= */

function Chapter05() {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className="
        relative
        flex
        w-full
        justify-end
      "
    >

      {/* LEFT NUMBER */}

      <div
        className={`
          pointer-events-none

          absolute
          left-[2vw]
          top-1/2

          hidden
          -translate-y-1/2

          text-[18rem]
          font-light
          leading-none

          text-white/[0.025]

          lg:block

          transition-all
          duration-[1500ms]

          ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-20 opacity-0"
          }
        `}
      >
        05
      </div>


      {/* RIGHT CONTENT */}

      <div
        className={`
          relative
          z-10

          w-full
          max-w-[720px]

          transition-all
          duration-[1300ms]

          ${
            visible
              ? "translate-x-0 opacity-100 blur-0"
              : "translate-x-20 opacity-0 blur-[7px]"
          }
        `}
      >

        <ChapterMeta
          number="05"
          label="ALWAYS LEARNING"
          visible={visible}
          align="right"
        />

        <h2
          className="
            mt-8

            text-right

            text-5xl
            font-light
            leading-[1.03]
            tracking-[-0.04em]

            text-white/90

            md:text-7xl
          "
        >
          I'm still
          <br />
          figuring
          <br />
          <span className="text-violet-300/75">
            things out.
          </span>
        </h2>

        <EssayText
          visible={visible}
          align="right"
        >
          I'm still a student. I'm still
          learning technologies that sometimes
          feel completely unfamiliar. There are
          projects that work beautifully and
          projects that break for reasons I
          don't understand for hours. There
          are ideas that turn out to be terrible
          and others that become something much
          better than I expected. I've started
          to appreciate that this is what
          learning actually looks like.
        </EssayText>

      </div>

    </div>
  );
}


/* =========================================================
   CHAPTER 06
========================================================= */

function Chapter06() {
  const [ref, visible] = useReveal(0.3);

  return (
    <div
      ref={ref}
      className="
        mx-auto
        w-full
        max-w-[1100px]
        text-center
      "
    >

      <div
        className={`
          transition-all
          duration-700

          ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }
        `}
      >

        <ChapterMeta
          number="06"
          label="WHERE I'M GOING"
          visible={visible}
        />

      </div>


      <h2
        className={`
          mt-10

          text-6xl
          font-light
          leading-[0.95]
          tracking-[-0.05em]

          text-white/90

          md:text-8xl

          transition-all
          duration-[1400ms]
          delay-200

          ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-20 opacity-0"
          }
        `}
      >
        I want to build
        <br />
        <span className="text-violet-300/75">
          things worth remembering.
        </span>
      </h2>


      <p
        className={`
          mx-auto
          mt-12

          max-w-[820px]

          text-xl
          leading-[2]

          text-white/40

          md:text-2xl

          transition-all
          duration-[1300ms]
          delay-400

          ${
            visible
              ? "translate-y-0 opacity-100 blur-0"
              : "translate-y-16 opacity-0 blur-[6px]"
          }
        `}
      >
        I don't have every part of my future
        figured out, and I'm honestly okay
        with that. What I do know is that
        I want to keep building, creating
        and learning across the boundaries
        between technology and creativity.
        I want to work on ideas that are
        technically interesting but also
        have personality.
      </p>

    </div>
  );
}


/* =========================================================
   CONTACT
========================================================= */

function ContactSection({
  setCurrentPage,
}) {
  const [ref, visible] = useReveal(0.2);

  return (
    <section
      id="about-contact"
      className="
        relative
        min-h-screen
        w-full

        px-6
        sm:px-10
        md:px-[6vw]
        lg:px-[8vw]
        py-32
      "
    >

      <div
        ref={ref}
        className={`
          mx-auto
          flex
          min-h-[70vh]
          w-full
          max-w-[1440px]
          flex-col
          justify-center

          transition-all
          duration-[1500ms]

          ${
            visible
              ? "translate-y-0 opacity-100 blur-0"
              : "translate-y-20 opacity-0 blur-[7px]"
          }
        `}
      >

        <div className="
          text-[10px]
          tracking-[0.65em]
          text-violet-300/45
        ">
          07 // CONTACT
        </div>


        <h2
          className="
            mt-7

            text-7xl
            font-light
            leading-[0.9]
            tracking-[-0.05em]

            text-white/90

            md:text-8xl
            lg:text-[9rem]
          "
        >
          Let's
          <br />

          <span className="text-violet-300/75">
            talk.
          </span>
        </h2>


        <p
          className="
            mt-10

            max-w-[680px]

            text-xl
            leading-[1.9]

            text-white/40

            md:text-2xl
          "
        >
          Have an idea, want to collaborate,
          want to talk about technology,
          photography, AI, or simply want to
          say hello?
        </p>


        {/* CONTACTS */}

        <div
          className="
            mt-20
            grid
            w-full
            max-w-[900px]
            grid-cols-1
            gap-x-20
            gap-y-12
            md:grid-cols-2
          "
        >

          {/* EMAIL */}
          <ContactLink
            label="EMAIL"
            value="pkdpkdkld@gmail.com"
            href="mailto:pkdpkdkld@gmail.com"
          />

          {/* INSTAGRAM */}
          <ContactLink
            label="INSTAGRAM"
            value="@trideepnaryandash"
            href="https://www.instagram.com/trideepnaryandash?igsh=MW5lYTh3bTJuanowcg%3D%3D&utm_source=qr"
          />

          {/* GITHUB */}
          <ContactLink
            label="GITHUB"
            value="github.com/trideepnarayandash"
            href="https://github.com/trideepnarayandash"
          />

          {/* LINKEDIN */}
          <ContactLink
            label="LINKEDIN"
            value="linkedin.com/in/trideepnarayandash"
            href="https://www.linkedin.com/in/trideepnarayandash/"
          />

        </div>

        {/* FOOTER */}

        <div
          className="
            mt-28

            flex
            flex-col
            gap-4

            border-t
            border-white/[0.08]

            pt-8

            md:flex-row
            md:items-center
            md:justify-between
          "
        >

          <span className="
            text-[8px]
            tracking-[0.4em]
            text-white/20
          ">
            TRIDEEP NARAYAN DASH
          </span>

          <span className="
            text-[8px]
            tracking-[0.3em]
            text-white/15
          ">
            DEVELOPER • PHOTOGRAPHER • AI ENTHUSIAST
          </span>

        </div>


        <button
          onClick={() => setCurrentPage("home")}
          className="
            group

            mt-14

            flex
            items-center
            gap-4

            w-fit

            rounded-full

            border
            border-violet-400/30

            bg-violet-500/[0.08]
            backdrop-blur-md

            px-9
            py-4

            text-[10px]
            tracking-[0.4em]

            text-violet-200/70

            shadow-[0_0_30px_rgba(139,92,246,0.08)]

            transition-all
            duration-500

            hover:border-violet-300/60
            hover:bg-violet-500/[0.15]
            hover:text-white

            hover:shadow-[0_0_35px_rgba(139,92,246,0.25)]

            hover:-translate-y-1
          "
        >
          <span
            className="
              text-lg
              text-violet-300/70

              transition-transform
              duration-500

              group-hover:-translate-x-1
            "
          >
            ←
          </span>

          <span>
            RETURN TO UNIVERSE
          </span>

          <span
            className="
              h-px
              w-8

              bg-violet-400/30

              transition-all
              duration-500

              group-hover:w-12
              group-hover:bg-violet-300/70
            "
          />
        </button>

      </div>

    </section>
  );
}


/* =========================================================
   CONTACT LINK
========================================================= */

function ContactLink({
  label,
  value,
  href,
}) {
  return (
    <a
      href={href}
      target={
        href.startsWith("mailto:")
          ? undefined
          : "_blank"
      }
      rel="noreferrer"
      className="
        group

        block
        w-fit

        border-b
        border-white/[0.08]

        pb-5
        pr-20

        transition-all
        duration-500

        hover:border-violet-400/50
      "
    >

      <div className="
        text-[8px]
        tracking-[0.45em]
        text-white/20
      ">
        {label}
      </div>

      <div
        className="
          mt-3

          text-xl
          tracking-wide

          text-white/50

          transition-colors
          duration-300

          group-hover:text-violet-300/80

          md:text-2xl
        "
      >
        {value}
      </div>

    </a>
  );
}
