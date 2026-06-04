import React from "react";

export default function WatchLater({ watchLater, onSelectVideo, onRemoveFromWatchLater }) {
  const handlePlayAll = () => {
    if (watchLater.length > 0) {
      onSelectVideo(watchLater[0]);
    }
  };

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <div className="flex flex-col lg:flex-row gap-lg">
        {/* Left Column: Playlist Details Card */}
        <div className="w-full lg:w-96 shrink-0 bg-surface-container-low border border-outline-variant/10 rounded-2xl p-lg flex flex-col justify-between h-fit lg:sticky lg:top-24">
          <div>
            <div className="relative aspect-video rounded-xl overflow-hidden mb-lg bg-surface-container border border-outline-variant/20 shadow-lg">
              {watchLater.length > 0 ? (
                <>
                  <img alt="Watch Later Playlist Cover" className="w-full h-full object-cover opacity-60" src={watchLater[0].thumbnail} />
                  <div className="absolute inset-0 flex flex-col justify-end p-md bg-gradient-to-t from-black/80 to-transparent">
                    <span className="material-symbols-outlined text-white text-3xl mb-1">playlist_play</span>
                    <span className="text-white text-metadata-sm font-bold uppercase tracking-wider">Watch Later</span>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-4xl mb-2">schedule</span>
                  <span className="text-metadata-sm">Empty Playlist</span>
                </div>
              )}
            </div>
            <h1 className="font-headline-lg text-headline-lg mb-2">Watch Later</h1>
            <p className="text-secondary text-body-md mb-lg">Your personal bookmarks folder to watch later.</p>
            <div className="flex items-center gap-md text-metadata-sm text-secondary mb-lg">
              <span>{watchLater.length} videos</span>
              <span>Updated today</span>
            </div>
          </div>

          {watchLater.length > 0 && (
            <div className="flex gap-sm">
              <button
                onClick={handlePlayAll}
                className="flex-1 bg-on-surface text-surface hover:bg-secondary transition-colors font-title-sm py-3 px-md rounded-lg flex items-center justify-center gap-sm"
              >
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span> Play All
              </button>
              <button className="bg-surface-container hover:bg-surface-container-highest transition-colors font-title-sm py-3 px-3 rounded-lg border border-outline-variant/30 flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-lg">shuffle</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Playlist Items List */}
        <div className="flex-1 flex flex-col gap-sm">
          {watchLater.length === 0 ? (
            <div className="bg-surface-container/20 border border-outline-variant/10 rounded-2xl p-xl text-center text-secondary py-20 flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-6xl mb-4 text-secondary/40">schedule</span>
              <h2 className="font-title-md text-title-md text-on-surface mb-2">No videos saved</h2>
              <p className="text-body-md max-w-sm mb-6">
                Save videos to watch later while browsing. They will appear here for easy access.
              </p>
            </div>
          ) : (
            watchLater.map((video, index) => (
              <div
                key={`wl-list-${video.id}`}
                className="flex items-center gap-md group p-sm hover:bg-surface-container-low/50 rounded-2xl transition-colors border border-transparent hover:border-outline-variant/10 cursor-pointer"
                onClick={() => onSelectVideo(video)}
              >
                {/* Index numbering */}
                <span className="w-8 font-bold font-title-sm text-secondary text-center select-none">{index + 1}</span>

                {/* Thumbnail */}
                <div className="relative w-36 sm:w-44 aspect-video rounded-xl overflow-hidden bg-surface-container shrink-0 border border-outline-variant/10">
                  <img alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={video.thumbnail} />
                  <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] px-1 rounded font-bold text-white">
                    {video.duration}
                  </span>
                </div>

                {/* Info Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-title-sm text-title-sm text-on-surface line-clamp-1 leading-tight group-hover:text-primary transition-colors truncate">
                    {video.title}
                  </h3>
                  <p className="text-secondary text-metadata-sm mt-1 truncate">
                    {video.channelName} • {video.views} views
                  </p>
                </div>

                {/* Remove button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFromWatchLater(video.id);
                  }}
                  className="p-2 hover:bg-surface-container-highest rounded-full text-secondary hover:text-error transition-colors flex items-center justify-center"
                  title="Remove from Watch Later"
                >
                  <span className="material-symbols-outlined text-lg">delete</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
