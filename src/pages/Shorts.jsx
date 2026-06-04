import React, { useState, useRef, useEffect } from "react";
import { SHORTS } from "../mockData";

export default function Shorts({ onToggleSubscribe, isSubscribed }) {
  const [activeShortIdx, setActiveShortIdx] = useState(0);
  const [likedShorts, setLikedShorts] = useState({});
  const [playingState, setPlayingState] = useState({});
  const [subStates, setSubStates] = useState({});

  const containerRef = useRef(null);
  const videoRefs = useRef([]);

  // Handle intersection observer to auto-play/pause videos on scroll
  useEffect(() => {
    const observerOptions = {
      root: containerRef.current,
      rootMargin: "0px",
      threshold: 0.6, // Trigger when 60% of the video is visible
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        const index = parseInt(entry.target.dataset.index, 10);
        const video = videoRefs.current[index];

        if (entry.isIntersecting) {
          setActiveShortIdx(index);
          if (video) {
            video.currentTime = 0;
            video.play()
              .then(() => {
                setPlayingState((prev) => ({ ...prev, [index]: true }));
              })
              .catch((err) => console.log("Auto-play failed:", err));
          }
        } else {
          if (video) {
            video.pause();
            setPlayingState((prev) => ({ ...prev, [index]: false }));
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    // Select all sections inside the container
    const targets = containerRef.current?.querySelectorAll("section") || [];
    targets.forEach((target) => observer.observe(target));

    return () => {
      targets.forEach((target) => observer.unobserve(target));
      observer.disconnect();
    };
  }, []);

  const handleVideoClick = (index) => {
    const video = videoRefs.current[index];
    if (!video) return;

    if (playingState[index]) {
      video.pause();
      setPlayingState((prev) => ({ ...prev, [index]: false }));
    } else {
      video.play()
        .then(() => {
          setPlayingState((prev) => ({ ...prev, [index]: true }));
        })
        .catch((err) => console.log("Play failed:", err));
    }
  };

  const handleLike = (id, event) => {
    event.stopPropagation();
    setLikedShorts((prev) => {
      const next = !prev[id];
      // Animating the button click
      const btn = event.currentTarget;
      btn.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.3)", color: "#ff5540" },
          { transform: "scale(1)" },
        ],
        { duration: 250 }
      );
      return { ...prev, [id]: next };
    });
  };

  const handleSubscribeToggle = (author, index) => {
    setSubStates((prev) => ({ ...prev, [author]: !prev[author] }));
    if (onToggleSubscribe) {
      onToggleSubscribe(author);
    }
  };

  const scrollNext = () => {
    const nextIdx = Math.min(activeShortIdx + 1, SHORTS.length - 1);
    const element = containerRef.current?.querySelectorAll("section")[nextIdx];
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollPrev = () => {
    const prevIdx = Math.max(activeShortIdx - 1, 0);
    const element = containerRef.current?.querySelectorAll("section")[prevIdx];
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden relative bg-black select-none">
      {/* Main Vertical Feed Container */}
      <main
        ref={containerRef}
        className="flex-1 flex flex-col items-center bg-background overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        {SHORTS.map((short, idx) => {
          const isLiked = likedShorts[short.id];
          const isSubscribedToChan = subStates[short.author] || isSubscribed(short.author);

          return (
            <section
              key={short.id}
              data-index={idx}
              className="relative h-[calc(100vh-64px)] flex flex-row items-center justify-center snap-start w-full max-w-4xl px-md py-4"
            >
              <div className="flex items-end gap-lg h-full max-h-[80vh] w-full justify-center">
                {/* 9:16 Video Player Card */}
                <div
                  onClick={() => handleVideoClick(idx)}
                  className="relative h-full aspect-[9/16] bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/20 group cursor-pointer flex-shrink-0"
                >
                  <video
                    ref={(el) => (videoRefs.current[idx] = el)}
                    src={short.videoUrl}
                    loop
                    playsInline
                    muted={idx !== activeShortIdx} // Only play sound for active short
                    className="w-full h-full object-cover"
                  />

                  {/* UI Overlay on bottom */}
                  <div className="absolute inset-0 flex flex-col justify-end p-lg glass-overlay pointer-events-none">
                    <div className="mb-md pointer-events-auto">
                      <div className="flex items-center gap-md mb-sm">
                        <div className="w-10 h-10 rounded-full border-2 border-primary-container overflow-hidden shrink-0">
                          <img alt={short.author} className="w-full h-full object-cover" src={short.avatar} />
                        </div>
                        <span className="font-title-sm text-title-sm font-bold text-on-surface truncate max-w-[120px]">
                          {short.author}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSubscribeToggle(short.author, idx);
                          }}
                          className={`px-md py-1 rounded-full font-label-caps text-[10px] tracking-wider transition-all duration-300 ${
                            isSubscribedToChan
                              ? "bg-surface-container/80 text-on-surface border border-outline-variant/30"
                              : "bg-primary-container text-on-primary-container hover:brightness-110 font-bold"
                          }`}
                        >
                          {isSubscribedToChan ? "SUBSCRIBED" : "SUBSCRIBE"}
                        </button>
                      </div>
                      <h1 className="text-title-md font-title-md font-medium text-on-surface leading-tight line-clamp-2">
                        {short.title}
                      </h1>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-sm">
                      <div
                        className="h-full bg-primary-container"
                        style={{ width: idx === activeShortIdx ? "35%" : "0%" }}
                      ></div>
                    </div>
                  </div>

                  {/* Play/Pause Overlay indicator on click */}
                  {!playingState[idx] && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/35 pointer-events-none transition-opacity duration-200">
                      <span className="material-symbols-outlined text-on-surface text-6xl drop-shadow-xl select-none">
                        play_arrow
                      </span>
                    </div>
                  )}
                </div>

                {/* Right side interaction buttons */}
                <div className="flex flex-col gap-xl pb-lg shrink-0 items-center justify-end select-none">
                  {/* Like Button */}
                  <div className="flex flex-col items-center gap-xs">
                    <button
                      onClick={(e) => handleLike(short.id, e)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 border border-outline-variant/10 shadow-lg ${
                        isLiked
                          ? "bg-primary-container text-on-primary-container font-bold"
                          : "bg-surface-container-high text-on-surface hover:bg-surface-variant"
                      }`}
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        thumb_up
                      </span>
                    </button>
                    <span className="text-metadata-sm font-metadata-sm text-on-surface-variant font-medium">
                      {isLiked ? "125K" : short.likes}
                    </span>
                  </div>

                  {/* Dislike */}
                  <div className="flex flex-col items-center gap-xs">
                    <button className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-variant border border-outline-variant/10 shadow-lg transition-colors">
                      <span className="material-symbols-outlined">thumb_down</span>
                    </button>
                    <span className="text-metadata-sm font-metadata-sm text-on-surface-variant font-medium">
                      Dislike
                    </span>
                  </div>

                  {/* Comments */}
                  <div className="flex flex-col items-center gap-xs">
                    <button className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-variant border border-outline-variant/10 shadow-lg transition-colors">
                      <span className="material-symbols-outlined">comment</span>
                    </button>
                    <span className="text-metadata-sm font-metadata-sm text-on-surface-variant font-medium">
                      {short.comments}
                    </span>
                  </div>

                  {/* Share */}
                  <div className="flex flex-col items-center gap-xs">
                    <button className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-variant border border-outline-variant/10 shadow-lg transition-colors">
                      <span className="material-symbols-outlined">share</span>
                    </button>
                    <span className="text-metadata-sm font-metadata-sm text-on-surface-variant font-medium">
                      Share
                    </span>
                  </div>

                  {/* More */}
                  <button className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-variant border border-outline-variant/10 shadow-lg transition-colors">
                    <span className="material-symbols-outlined">more_horiz</span>
                  </button>

                  {/* Rotating sound disc */}
                  <div className="mt-md relative">
                    <div
                      className={`w-12 h-12 rounded-full border-4 border-surface-container-highest overflow-hidden shadow-2xl ${
                        playingState[idx] ? "animate-[spin_4s_linear_infinite]" : ""
                      }`}
                    >
                      <img alt="Music disc" className="w-full h-full object-cover" src={short.discImage} />
                    </div>
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-primary-container rounded-full flex items-center justify-center border-2 border-background text-[8px] text-white">
                      🎵
                    </span>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* Floating Desktop Navigation Arrows on desktop */}
      <div className="absolute right-24 top-1/2 -translate-y-1/2 flex flex-col gap-md hidden xl:flex z-40">
        <button
          onClick={scrollPrev}
          disabled={activeShortIdx === 0}
          className="p-md rounded-full bg-surface-container-high/80 backdrop-blur hover:bg-primary-container hover:text-on-primary-container disabled:opacity-40 disabled:hover:bg-surface-container-high disabled:hover:text-secondary text-on-surface transition-all shadow-xl active:scale-95 border border-outline-variant/20"
        >
          <span className="material-symbols-outlined text-[24px]">expand_less</span>
        </button>
        <button
          onClick={scrollNext}
          disabled={activeShortIdx === SHORTS.length - 1}
          className="p-md rounded-full bg-surface-container-high/80 backdrop-blur hover:bg-primary-container hover:text-on-primary-container disabled:opacity-40 disabled:hover:bg-surface-container-high disabled:hover:text-secondary text-on-surface transition-all shadow-xl active:scale-95 border border-outline-variant/20"
        >
          <span className="material-symbols-outlined text-[24px]">expand_more</span>
        </button>
      </div>
    </div>
  );
}
