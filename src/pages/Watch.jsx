import React, { useState, useEffect, useRef } from "react";
import VideoCard from "../components/VideoCard";

export default function Watch({ video, videos, onSelectVideo, onToggleSubscribe, isSubscribed, onAddComment }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [newCommentText, setNewCommentText] = useState("");
  const [liked, setLiked] = useState(false);
  
  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);

  // Suggested videos (all videos except current one)
  const suggestedVideos = videos.filter((v) => v.id !== video.id);

  // Sync state if video changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setLiked(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [video]);

  // Video playback listeners
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => console.log("Play failed: ", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleScrub = (e) => {
    const newTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      videoRef.current.muted = newVolume === 0;
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      videoRef.current.volume = nextMuted ? 0 : volume;
    }
  };

  const changePlaybackRate = (rate) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;

    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error(`Fullscreen request failed: ${err.message}`);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  // Format time (e.g. 12:45)
  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "0:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    if (onAddComment) {
      onAddComment(video.id, {
        user: "You",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFz6leaLoRy6S61hR7Z2njusTKBmlXxA9J-s50fQY4wT_NuQa1yJQySLOI8Vnm0V2qLaZsO-75-xLr_JLFkBgCcYc2iiRUCTU86umLl_U1_bnqJgEjzcytL3-GIQCzaw9t44A0RiIB2ZcKqxf3qq4HIwusK-E6Mp69oEGgGaq39j80BLaeXxohhBe6SJ5Z1q-XM8_Od_QRVbxnfYpywXLo8hw0jCA8gZsEXpxlhybRyi_rDjaOhVA_8meZapJpKAzgXCt4hfPQ0w", // Mock user avatar
        time: "Just now",
        text: newCommentText,
        likes: 0
      });
    }
    setNewCommentText("");
  };

  return (
    <main className="flex flex-col lg:flex-row gap-lg px-margin-mobile md:px-margin-desktop py-md max-w-[1800px] mx-auto min-h-[calc(100vh-64px)] w-full">
      {/* Left Column: Main Player & Content */}
      <section className="flex-1 min-w-0">
        
        {/* Custom Video Player Container */}
        <div 
          ref={playerContainerRef}
          className="relative aspect-video bg-black rounded-xl overflow-hidden group mb-md border border-outline-variant/10 shadow-2xl"
        >
          <video
            ref={videoRef}
            src={video.videoUrl}
            className="w-full h-full object-contain cursor-pointer"
            onClick={togglePlay}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
          />

          {/* Large Center Play Overlay */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/40">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                className="bg-primary/90 text-on-primary-container p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all pointer-events-auto"
              >
                <span className="material-symbols-outlined text-[48px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_arrow
                </span>
              </button>
            </div>
          )}

          {/* Custom Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-md video-gradient-overlay flex flex-col gap-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {/* Progress Bar/Scrubber */}
            <div className="flex items-center gap-sm">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleScrub}
                className="w-full h-1 bg-white/20 hover:h-2 rounded-full cursor-pointer accent-primary appearance-none outline-none transition-all"
              />
            </div>

            {/* Controls Row */}
            <div className="flex justify-between items-center text-white">
              <div className="flex items-center gap-md">
                <button onClick={togglePlay} className="hover:text-primary transition-colors focus:outline-none">
                  <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: isPlaying ? "'FILL' 1" : "'FILL' 0" }}>
                    {isPlaying ? "pause" : "play_arrow"}
                  </span>
                </button>
                <div className="flex items-center gap-sm group/vol">
                  <button onClick={toggleMute} className="hover:text-primary transition-colors focus:outline-none">
                    <span className="material-symbols-outlined text-[24px]">
                      {isMuted ? "volume_off" : volume < 0.5 ? "volume_down" : "volume_up"}
                    </span>
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-0 group-hover/vol:w-16 h-1 rounded-full cursor-pointer accent-on-surface appearance-none outline-none transition-all duration-300"
                  />
                </div>
                <span className="text-metadata-sm font-metadata-sm">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-md">
                {/* Speed selector */}
                <div className="relative group/speed">
                  <button className="text-metadata-sm font-bold hover:text-primary transition-colors focus:outline-none uppercase">
                    {playbackRate}x
                  </button>
                  <div className="hidden group-hover/speed:flex flex-col absolute bottom-full right-0 bg-surface-container border border-outline-variant rounded-lg p-1 min-w-[70px] shadow-xl">
                    {[0.5, 1, 1.25, 1.5, 2].map((rate) => (
                      <button
                        key={rate}
                        onClick={() => changePlaybackRate(rate)}
                        className={`text-metadata-sm p-1 rounded hover:bg-surface-container-high transition-colors ${playbackRate === rate ? 'text-primary font-bold' : 'text-on-surface'}`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={toggleFullscreen} className="hover:text-primary transition-colors focus:outline-none">
                  <span className="material-symbols-outlined text-[24px]">
                    {isFullscreen ? "fullscreen_exit" : "fullscreen"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Title */}
        <h1 className="font-headline-lg text-headline-lg mb-sm tracking-tight leading-tight">
          {video.title}
        </h1>

        {/* Action Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-md mb-lg">
          <div className="flex items-center gap-md">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/10">
              <img alt="Channel Avatar" className="w-full h-full object-cover" src={video.channelAvatar} />
            </div>
            <div>
              <p className="font-title-sm text-title-sm font-bold">{video.channelName}</p>
              <p className="font-metadata-sm text-metadata-sm text-secondary">{video.subscribers} subscribers</p>
            </div>
            <button
              onClick={() => onToggleSubscribe(video.channelName)}
              className={`ml-lg font-title-sm px-lg py-2 rounded-full transition-all duration-300 ${
                isSubscribed
                  ? "bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant/30"
                  : "bg-on-surface text-surface hover:bg-secondary"
              }`}
            >
              {isSubscribed ? "Subscribed" : "Subscribe"}
            </button>
          </div>

          {/* Right Action Items */}
          <div className="flex items-center gap-sm overflow-x-auto pb-xs">
            <div className="flex bg-surface-container rounded-full overflow-hidden border border-outline-variant/10">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-xs px-md py-sm hover:bg-surface-container-highest transition-colors border-r border-outline-variant/30 ${liked ? 'text-primary' : ''}`}
              >
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: liked ? "'FILL' 1" : "'FILL' 0" }}>
                  thumb_up
                </span>
                <span className="text-metadata-sm font-bold">{liked ? "143K" : "142K"}</span>
              </button>
              <button className="px-md py-sm hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined text-[20px]">thumb_down</span>
              </button>
            </div>
            <button className="flex items-center gap-xs bg-surface-container px-md py-sm rounded-full hover:bg-surface-container-highest border border-outline-variant/10 transition-colors">
              <span className="material-symbols-outlined text-[20px]">share</span>
              <span className="text-metadata-sm font-bold">Share</span>
            </button>
            <button className="flex items-center gap-xs bg-surface-container px-md py-sm rounded-full hover:bg-surface-container-highest border border-outline-variant/10 transition-colors">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span className="text-metadata-sm font-bold">Download</span>
            </button>
            <button className="bg-surface-container p-sm rounded-full hover:bg-surface-container-highest border border-outline-variant/10 transition-colors">
              <span className="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
          </div>
        </div>

        {/* Description Box */}
        <div 
          onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
          className="bg-surface-container-low p-md rounded-xl hover:bg-surface-container transition-colors cursor-pointer group"
        >
          <p className="font-title-sm text-title-sm mb-xs">{video.views} views • {video.timeAgo}</p>
          <div className="text-body-md font-body-md text-on-surface/90 space-y-md">
            <p className="leading-relaxed whitespace-pre-wrap">{video.description}</p>
            {isDescriptionExpanded && (
              <div className="mt-md border-t border-outline-variant/30 pt-md text-secondary animate-[fadeIn_0.2s_ease-out]">
                <p className="font-bold text-on-surface mb-2">Resources and Links:</p>
                <p>• StreamFlow Official Documentation</p>
                <p>• Source code templates in Stitch Workspace</p>
                <p>• Premium Dark Aesthetics Guidelines</p>
              </div>
            )}
            <button className="font-bold text-on-surface-variant hover:underline mt-1">
              {isDescriptionExpanded ? "Show less" : "...more"}
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-xl">
          <div className="flex items-center gap-xl mb-lg">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile">
              {video.comments?.length || 0} Comments
            </h2>
            <button className="flex items-center gap-xs font-title-sm hover:text-primary transition-colors">
              <span className="material-symbols-outlined">sort</span>
              Sort by
            </button>
          </div>

          {/* Add Comment Input */}
          <form onSubmit={handleCommentSubmit} className="flex gap-md mb-xl items-start">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden flex-shrink-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">account_circle</span>
            </div>
            <div className="flex-1">
              <input
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                className="w-full bg-transparent border-b border-outline-variant focus:border-on-surface focus:ring-0 py-xs text-body-md transition-all outline-none"
                placeholder="Add a public comment..."
                type="text"
              />
              {newCommentText.trim() && (
                <div className="flex justify-end gap-md mt-sm animate-[fadeIn_0.15s_ease-out]">
                  <button
                    type="button"
                    onClick={() => setNewCommentText("")}
                    className="text-on-surface px-md py-sm rounded-full hover:bg-surface-container transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-primary-container text-on-primary-container px-md py-sm rounded-full font-bold hover:brightness-110 transition-all"
                  >
                    Comment
                  </button>
                </div>
              )}
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-lg pb-10">
            {video.comments?.map((comment) => (
              <div key={comment.id} className="flex gap-md">
                <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden flex-shrink-0">
                  {comment.avatar ? (
                    <img alt={comment.user} className="w-full h-full object-cover" src={comment.avatar} />
                  ) : (
                    <span className="material-symbols-outlined flex items-center justify-center h-full text-secondary text-2xl">
                      account_circle
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-sm mb-xs">
                    <span className="font-title-sm text-title-sm font-bold text-on-surface">{comment.user}</span>
                    <span className="text-metadata-sm text-secondary">{comment.time}</span>
                  </div>
                  <p className="text-body-md mb-sm text-on-surface/90 leading-relaxed">{comment.text}</p>
                  <div className="flex items-center gap-md text-secondary">
                    <div className="flex items-center gap-xs">
                      <button className="hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                      </button>
                      <span className="text-metadata-sm">{comment.likes}</span>
                    </div>
                    <button className="hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[18px]">thumb_down</span>
                    </button>
                    <button className="text-metadata-sm font-bold hover:bg-surface-container-highest px-md py-xs rounded-full transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right Column: Suggested Videos Sidebar */}
      <aside className="w-full lg:w-[400px] flex-shrink-0">
        <div className="flex gap-sm overflow-x-auto no-scrollbar mb-md pb-xs border-b border-outline-variant/10">
          <button className="bg-on-surface text-surface px-md py-sm rounded-lg text-metadata-sm font-bold whitespace-nowrap">
            All
          </button>
          <button className="bg-surface-container hover:bg-surface-container-highest text-on-surface transition-colors px-md py-sm rounded-lg text-metadata-sm font-bold whitespace-nowrap border border-outline-variant/10">
            Related
          </button>
          <button className="bg-surface-container hover:bg-surface-container-highest text-on-surface transition-colors px-md py-sm rounded-lg text-metadata-sm font-bold whitespace-nowrap border border-outline-variant/10">
            Recently Uploaded
          </button>
        </div>

        {/* Suggested Videos Stack */}
        <div className="flex flex-col gap-md">
          {suggestedVideos.map((sVideo) => (
            <div
              key={sVideo.id}
              onClick={() => onSelectVideo(sVideo)}
              className="flex gap-sm group cursor-pointer"
            >
              <div className="relative w-40 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-low border border-outline-variant/10">
                <img alt={sVideo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={sVideo.thumbnail} />
                <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] px-1 rounded font-bold text-white">
                  {sVideo.duration}
                </span>
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-start">
                <h3 className="font-title-sm text-title-sm line-clamp-2 leading-tight group-hover:text-primary transition-colors text-on-surface duration-200">
                  {sVideo.title}
                </h3>
                <p className="text-metadata-sm text-secondary mt-1 hover:text-on-surface transition-colors truncate">
                  {sVideo.channelName}
                </p>
                <p className="text-metadata-sm text-secondary mt-0.5">
                  {sVideo.views} views • {sVideo.timeAgo}
                </p>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </main>
  );
}
