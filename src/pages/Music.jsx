import { useEffect, useRef, useState } from "react";
import "./Music.css";

const BOLLYWOOD_PLAYLIST_ID =
  "PLu1VwkFUm56jdkb3_AK9KHBOudjDQ3-J9";

const MUSIC_ARTWORK = [
  "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?auto=format&fit=crop&w=900&q=90",
  "https://images.unsplash.com/photo-1524650359799-842906ca1c06?auto=format&fit=crop&w=900&q=90",
];

function getRandomArtwork() {
  return MUSIC_ARTWORK[
    Math.floor(
      Math.random() * MUSIC_ARTWORK.length
    )
  ];
}

export default function Music({
  setCurrentPage,
  onPlayingChange,
}) {
  const playerRef = useRef(null);
  const playerContainerRef = useRef(null);
  const progressTimerRef = useRef(null);

  const [playerReady, setPlayerReady] =
    useState(false);

  const [playing, setPlaying] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [volume, setVolume] =
    useState(70);

  const [songTitle, setSongTitle] =
    useState("Bollywood Radio");

  const [artist, setArtist] =
    useState("Random Discovery");

  const [artwork, setArtwork] =
    useState(getRandomArtwork);

  /*
  ========================================
  UP NEXT
  ========================================
  */

  const [nextArtwork, setNextArtwork] =
    useState(getRandomArtwork);

  const [nextTitle, setNextTitle] =
    useState("Next Discovery");

  const [nextArtist, setNextArtist] =
    useState("Random Radio");


  /*
  ========================================
  LOAD YOUTUBE IFRAME API
  ========================================
  */

  useEffect(() => {
    const createPlayer = () => {
      if (
        !window.YT ||
        !window.YT.Player ||
        playerRef.current
      ) {
        return;
      }

      playerRef.current =
        new window.YT.Player(
          playerContainerRef.current,
          {
            width: "200",
            height: "200",

            playerVars: {
              autoplay: 0,
              controls: 0,
              playsinline: 1,
              rel: 0,
              modestbranding: 1,

              listType: "playlist",
              list: BOLLYWOOD_PLAYLIST_ID,

              origin:
                window.location.origin,
            },

            events: {
              onReady:
                handlePlayerReady,

              onStateChange:
                handlePlayerStateChange,

              onError:
                handlePlayerError,
            },
          }
        );
    };


    /*
    YouTube API already loaded
    */

    if (
      window.YT &&
      window.YT.Player
    ) {
      createPlayer();
      return;
    }


    /*
    Check existing script
    */

    const existingScript =
      document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );


    /*
    Add YouTube script
    */

    if (!existingScript) {
      const script =
        document.createElement(
          "script"
        );

      script.src =
        "https://www.youtube.com/iframe_api";

      script.async = true;

      document.body.appendChild(
        script
      );
    }


    /*
    Wait for API
    */

    const previousReady =
      window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady =
      () => {
        previousReady?.();

        createPlayer();
      };


    return () => {
      window.onYouTubeIframeAPIReady =
        previousReady;
    };
  }, []);


  /*
  ========================================
  PLAYER READY
  ========================================
  */

  const handlePlayerReady = () => {
    if (!playerRef.current) {
      return;
    }

    setPlayerReady(true);


    /*
    Volume
    */

    playerRef.current.setVolume(
      volume
    );


    /*
    Shuffle playlist
    */

    playerRef.current.setShuffle(
      true
    );


    /*
    Get playlist
    */

    const playlist =
      playerRef.current.getPlaylist();


    /*
    Start from random position
    */

    if (
      playlist &&
      playlist.length > 0
    ) {
      const randomIndex =
        Math.floor(
          Math.random() *
            playlist.length
        );

      playerRef.current.playVideoAt(
        randomIndex
      );


      /*
      Don't autoplay
      */

      playerRef.current.pauseVideo();


      setTimeout(() => {
        updateSongInfo();
        updateNextSong();
      }, 600);
    }
  };


  /*
  ========================================
  PLAYER STATE
  ========================================
  */

  const handlePlayerStateChange =
    (event) => {
      if (!window.YT) {
        return;
      }


      /*
      PLAYING
      */

      if (
        event.data ===
        window.YT.PlayerState.PLAYING
      ) {
        setPlaying(true);

        onPlayingChange?.(true);

        startProgress();

        updateSongInfo();

        setArtwork(
          getRandomArtwork()
        );

        setTimeout(() => {
          updateNextSong();
        }, 500);
      }


      /*
      PAUSED
      */

      if (
        event.data ===
        window.YT.PlayerState.PAUSED
      ) {
        setPlaying(false);

        onPlayingChange?.(false);

        stopProgress();
      }


      /*
      ENDED
      */

      if (
        event.data ===
        window.YT.PlayerState.ENDED
      ) {
        setPlaying(false);

        onPlayingChange?.(false);

        stopProgress();

        setTimeout(() => {
          nextSong();
        }, 300);
      }


      /*
      CUED
      */

      if (
        event.data ===
        window.YT.PlayerState.CUED
      ) {
        updateSongInfo();

        updateNextSong();
      }
    };


  /*
  ========================================
  PLAYER ERROR
  ========================================
  */

  const handlePlayerError =
    (event) => {
      console.warn(
        "YouTube playback error:",
        event.data
      );


      /*
      Skip unavailable video
      */

      setTimeout(() => {
        nextSong();
      }, 500);
    };


  /*
  ========================================
  SONG INFORMATION
  ========================================
  */

  const updateSongInfo = () => {
    if (!playerRef.current) {
      return;
    }

    const videoData =
      playerRef.current
        .getVideoData?.();


    if (!videoData) {
      return;
    }


    if (videoData.title) {
      setSongTitle(
        cleanTitle(
          videoData.title
        )
      );
    }


    if (videoData.author) {
      setArtist(
        cleanArtist(
          videoData.author
        )
      );
    }
  };


  /*
  ========================================
  UP NEXT INFORMATION
  ========================================
  */

  const updateNextSong = () => {
    if (!playerRef.current) {
      return;
    }

    const playlist =
      playerRef.current
        .getPlaylist?.();

    const currentIndex =
      playerRef.current
        .getPlaylistIndex?.();


    if (
      !playlist ||
      playlist.length === 0 ||
      currentIndex === undefined ||
      currentIndex === null ||
      currentIndex < 0
    ) {
      setNextArtwork(
        getRandomArtwork()
      );

      setNextTitle(
        "Next Discovery"
      );

      setNextArtist(
        "Random Radio"
      );

      return;
    }


    /*
    Find next video
    */

    const nextIndex =
      (currentIndex + 1) %
      playlist.length;

    const nextVideoId =
      playlist[nextIndex];


    /*
    Use YouTube thumbnail
    */

    if (nextVideoId) {
      setNextArtwork(
        `https://i.ytimg.com/vi/${nextVideoId}/hqdefault.jpg`
      );
    } else {
      setNextArtwork(
        getRandomArtwork()
      );
    }


    /*
    YouTube IFrame API does not expose
    the next video's title before playback.
    */

    setNextTitle(
      "Next Discovery"
    );

    setNextArtist(
      "Random Radio"
    );
  };


  /*
  ========================================
  PLAY / PAUSE
  ========================================
  */

  const togglePlay = () => {
    if (
      !playerReady ||
      !playerRef.current
    ) {
      return;
    }


    if (playing) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };


  /*
  ========================================
  NEXT SONG
  ========================================
  */

  const nextSong = () => {
    if (
      !playerReady ||
      !playerRef.current
    ) {
      return;
    }

    setProgress(0);


    /*
    New artwork
    */

    setArtwork(
      getRandomArtwork()
    );


    /*
    Next shuffled song
    */

    playerRef.current.nextVideo();


    setTimeout(() => {
      updateSongInfo();
      updateNextSong();
    }, 700);
  };


  /*
  ========================================
  PREVIOUS SONG
  ========================================
  */

  const previousSong = () => {
    if (
      !playerReady ||
      !playerRef.current
    ) {
      return;
    }

    setProgress(0);


    /*
    New artwork
    */

    setArtwork(
      getRandomArtwork()
    );


    /*
    Previous shuffled song
    */

    playerRef.current.previousVideo();


    setTimeout(() => {
      updateSongInfo();
      updateNextSong();
    }, 700);
  };


  /*
  ========================================
  PROGRESS TRACKING
  ========================================
  */

  const startProgress = () => {
    stopProgress();

    progressTimerRef.current =
      setInterval(() => {
        if (
          !playerRef.current
        ) {
          return;
        }

        const duration =
          playerRef.current
            .getDuration?.() || 0;

        const currentTime =
          playerRef.current
            .getCurrentTime?.() || 0;

        if (duration > 0) {
          setProgress(
            (currentTime /
              duration) *
              100
          );
        }
      }, 250);
  };


  const stopProgress = () => {
    if (
      progressTimerRef.current
    ) {
      clearInterval(
        progressTimerRef.current
      );

      progressTimerRef.current =
        null;
    }
  };


  /*
  ========================================
  SEEK
  ========================================
  */

  const seekTrack = (event) => {
    if (!playerRef.current) {
      return;
    }

    const rect =
      event.currentTarget
        .getBoundingClientRect();

    const percentage =
      (event.clientX -
        rect.left) /
      rect.width;

    const safePercentage =
      Math.max(
        0,
        Math.min(
          1,
          percentage
        )
      );

    const duration =
      playerRef.current
        .getDuration?.() || 0;

    playerRef.current.seekTo(
      duration *
        safePercentage,
      true
    );
  };


  /*
  ========================================
  VOLUME
  ========================================
  */

  const changeVolume = (
    event
  ) => {
    const value =
      Number(
        event.target.value
      );

    setVolume(value);

    if (playerRef.current) {
      playerRef.current.setVolume(
        value
      );
    }
  };


  /*
  ========================================
  KEYBOARD CONTROLS
  ========================================
  */

  useEffect(() => {
    const handleKeyboard =
      (event) => {

        /*
        Ignore typing fields
        */

        if (
          event.target.tagName ===
            "INPUT" ||
          event.target.tagName ===
            "TEXTAREA"
        ) {
          return;
        }


        /*
        SPACE
        */

        if (
          event.code ===
          "Space"
        ) {
          event.preventDefault();

          togglePlay();
        }


        /*
        RIGHT
        */

        if (
          event.key ===
          "ArrowRight"
        ) {
          event.preventDefault();

          nextSong();
        }


        /*
        LEFT
        */

        if (
          event.key ===
          "ArrowLeft"
        ) {
          event.preventDefault();

          previousSong();
        }
      };


    window.addEventListener(
      "keydown",
      handleKeyboard
    );


    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  });


  /*
  ========================================
  CLEANUP
  ========================================
  */

  useEffect(() => {
    return () => {
      stopProgress();

      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, []);


  /*
  ========================================
  UI
  ========================================
  */

  return (
    <div className="music-page">

      {/* ================================= */}
      {/* BACK TO HOME */}
      {/* ================================= */}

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
        <span className="text-sm text-violet-300/60">
          ←
        </span>
        HOME
      </button>


      {/* ================================= */}
      {/* HIDDEN YOUTUBE PLAYER */}
      {/* ================================= */}

      <div
        ref={playerContainerRef}
        className="youtube-player-hidden"
      />


      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <div className="music-header">

        <span>
          TND // DIGITAL UNIVERSE
        </span>

        <h1>
          MUSIC
        </h1>

        <p>
          YOUR SOUNDTRACK THROUGH
          THE UNIVERSE
        </p>

      </div>


      {/* ================================= */}
      {/* AUDIO CORE */}
      {/* ================================= */}

      <div
        className={`audio-core ${
          playing
            ? "playing"
            : ""
        }`}
      >

        <div
          className="audio-ring ring-one"
        />

        <div
          className="audio-ring ring-two"
        />

        <div
          className="audio-ring ring-three"
        />

        <div className="audio-orb">

          <div className="orb-inner" />

        </div>

      </div>


      {/* ================================= */}
      {/* MUSIC PLAYER */}
      {/* ================================= */}

      <div className="music-player">


        {/* ================================= */}
        {/* ARTWORK */}
        {/* ================================= */}

        <div className="album-art-container">

          <img
            src={artwork}
            alt="Music artwork"
            className="album-art"
          />

          <div className="album-glow" />

        </div>


        {/* ================================= */}
        {/* CATEGORY */}
        {/* ================================= */}

        <div className="track-category">

          BOLLYWOOD • RANDOM RADIO

        </div>


        {/* ================================= */}
        {/* SONG TITLE */}
        {/* ================================= */}

        <h2>
          {songTitle}
        </h2>


        {/* ================================= */}
        {/* ARTIST */}
        {/* ================================= */}

        <p className="track-artist">

          {artist}

        </p>


        {/* ================================= */}
        {/* PROGRESS */}
        {/* ================================= */}

        <div
          className="music-progress"
          onClick={seekTrack}
        >

          <div
            className="music-progress-fill"
            style={{
              width:
                `${progress}%`,
            }}
          />

        </div>


        {/* ================================= */}
        {/* TIME */}
        {/* ================================= */}

        <div className="music-time">

          <span>
            {formatSeconds(
              playerRef.current
                ?.getCurrentTime?.() ||
                0
            )}
          </span>

          <span>
            {formatSeconds(
              playerRef.current
                ?.getDuration?.() ||
                0
            )}
          </span>

        </div>


        {/* ================================= */}
        {/* CONTROLS */}
        {/* ================================= */}

        <div className="music-controls">

          <button
            onClick={
              previousSong
            }
            aria-label="Previous song"
          >
            ↶
          </button>


          <button
            className="play-button"
            onClick={
              togglePlay
            }
            aria-label={
              playing
                ? "Pause"
                : "Play"
            }
          >

            {playing
              ? "Ⅱ"
              : "▶"}

          </button>


          <button
            onClick={
              nextSong
            }
            aria-label="Next song"
          >
            ↷
          </button>

        </div>


        {/* ================================= */}
        {/* VOLUME */}
        {/* ================================= */}

        <div className="music-volume">

          <button
            className="volume-button"
            onClick={() => {

              if (volume > 0) {

                setVolume(0);

                playerRef.current?.setVolume(
                  0
                );

              } else {

                setVolume(70);

                playerRef.current?.setVolume(
                  70
                );

              }

            }}
            aria-label="Toggle volume"
          >

            <span className="volume-icon">

              {volume === 0
                ? "×"
                : "◖"}

            </span>

          </button>


          <div className="volume-track">

            <div
              className="volume-fill"
              style={{
                width:
                  `${volume}%`,
              }}
            />

            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={
                changeVolume
              }
              aria-label="Volume"
            />

          </div>

        </div>


        {/* ================================= */}
        {/* RADIO STATUS */}
        {/* ================================= */}

        <div className="radio-status">

          <span className="radio-dot" />

          <div className="radio-status-text">

            <span>
              LIVE RADIO
            </span>

            <small>
              RANDOM DISCOVERY
            </small>

          </div>

        </div>

      </div>


      {/* ================================= */}
      {/* UP NEXT */}
      {/* ================================= */}

      <div className="up-next">

        <div className="up-next-label">

          UP NEXT

        </div>


        <div className="up-next-track">

          <img
            src={nextArtwork}
            alt="Next song"
          />


          <div className="up-next-info">

            <strong>
              {nextTitle}
            </strong>

            <span>
              {nextArtist}
            </span>

          </div>

        </div>

      </div>


      {/* ================================= */}
      {/* KEYBOARD HINT */}
      {/* ================================= */}

      <div className="music-keyboard">

        <span>
          SPACE
        </span>

        <small>
          PLAY / PAUSE
        </small>

        <span>
          ← →
        </span>

        <small>
          PREVIOUS / NEXT
        </small>

      </div>

    </div>
  );
}


/*
========================================
CLEAN SONG TITLE
========================================
*/

function cleanTitle(title) {
  if (!title) {
    return "Unknown Song";
  }

  let clean =
    title.trim();


  /*
  Remove leading/trailing quotes
  */

  clean = clean.replace(
    /^["'“”‘’]+|["'“”‘’]+$/g,
    ""
  );


  /*
  Take only first major section
  */

  clean =
    clean.split("|")[0];

  clean =
    clean.split("||")[0];


  /*
  Remove YouTube/video keywords
  */

  clean = clean

    .replace(
      /\(.*?official.*?\)/gi,
      ""
    )

    .replace(
      /\[.*?official.*?\]/gi,
      ""
    )

    .replace(
      /\(.*?lyrics.*?\)/gi,
      ""
    )

    .replace(
      /\[.*?lyrics.*?\]/gi,
      ""
    )

    .replace(
      /\(.*?lyrical.*?\)/gi,
      ""
    )

    .replace(
      /\[.*?lyrical.*?\]/gi,
      ""
    )

    .replace(
      /\(.*?full video.*?\)/gi,
      ""
    )

    .replace(
      /\[.*?full video.*?\]/gi,
      ""
    )

    .replace(
      /\(.*?full song.*?\)/gi,
      ""
    )

    .replace(
      /\[.*?full song.*?\]/gi,
      ""
    );


  /*
  Remove normal text keywords
  */

  clean = clean

    .replace(
      /\bofficial music video\b/gi,
      ""
    )

    .replace(
      /\bofficial video\b/gi,
      ""
    )

    .replace(
      /\bofficial audio\b/gi,
      ""
    )

    .replace(
      /\bfull video\b/gi,
      ""
    )

    .replace(
      /\bfull song\b/gi,
      ""
    )

    .replace(
      /\bvideo song\b/gi,
      ""
    )

    .replace(
      /\blyrical video\b/gi,
      ""
    )

    .replace(
      /\blyrics\b/gi,
      ""
    )

    .replace(
      /\blyrical\b/gi,
      ""
    )

    .replace(
      /\b4k\b/gi,
      ""
    )

    .replace(
      /\bhd\b/gi,
      ""
    )

    .replace(
      /\bremastered\b/gi,
      ""
    )

    .replace(
      /\bhd video\b/gi,
      "" 
    );


  /*
  Remove trailing separators
  */

  clean = clean

    .replace(
      /\s*[-–—:|]+\s*$/g,
      ""
    )

    .replace(
      /\s+/g,
      " "
    )

    .trim();


  /*
  Remove remaining quotes
  */

  clean = clean.replace(
    /^["'“”‘’]+|["'“”‘’]+$/g,
    ""
  );


  return (
    clean ||
    "Unknown Song"
  );
}


/*
========================================
CLEAN ARTIST
========================================
*/

function cleanArtist(artist) {
  if (!artist) {
    return "Random Discovery";
  }

  return artist

    .replace(
      /VEVO/gi,
      ""
    )

    .replace(
      /Official/gi,
      ""
    )

    .replace(
      /\s+/g,
      " "
    )

    .trim();
}


/*
========================================
FORMAT TIME
========================================
*/

function formatSeconds(seconds) {
  if (!seconds) {
    return "0:00";
  }

  const safeSeconds =
    Math.floor(seconds);

  const minutes =
    Math.floor(
      safeSeconds / 60
    );

  const remaining =
    safeSeconds % 60;

  return `${minutes}:${String(
    remaining
  ).padStart(2, "0")}`;
}