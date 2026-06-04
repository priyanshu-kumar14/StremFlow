import React from "react";
import VideoCard from "../components/VideoCard";

export default function Library({ history, watchLater, videos, onSelectVideo, navigateTo }) {
  // Use first 4 videos as Liked Videos placeholder
  const likedVideos = videos.slice(0, 3);

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <h1 className="font-headline-lg text-headline-lg mb-lg">Library</h1>

      {/* History section */}
      <section className="mb-xl">
        <div className="flex justify-between items-center mb-md">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-primary text-2xl">history</span>
            <h2 className="font-title-md text-title-md text-on-surface">History</h2>
          </div>
          <button 
            onClick={() => navigateTo("history")}
            className="text-primary font-bold text-metadata-sm hover:underline"
          >
            See all
          </button>
        </div>
        {history.length === 0 ? (
          <div className="bg-surface-container/30 border border-outline-variant/10 rounded-xl p-xl text-center text-secondary">
            No recently watched videos. Start watching to fill your history.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter md:gap-lg">
            {history.slice(0, 4).map((video) => (
              <VideoCard key={`hist-${video.id}`} video={video} onSelect={onSelectVideo} />
            ))}
          </div>
        )}
      </section>

      <div className="h-[1px] bg-outline-variant/20 my-xl"></div>

      {/* Watch Later section */}
      <section className="mb-xl">
        <div className="flex justify-between items-center mb-md">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
            <h2 className="font-title-md text-title-md text-on-surface">Watch Later</h2>
          </div>
          <button 
            onClick={() => navigateTo("watch-later")}
            className="text-primary font-bold text-metadata-sm hover:underline"
          >
            See all
          </button>
        </div>
        {watchLater.length === 0 ? (
          <div className="bg-surface-container/30 border border-outline-variant/10 rounded-xl p-xl text-center text-secondary">
            No videos saved for later.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter md:gap-lg">
            {watchLater.slice(0, 4).map((video) => (
              <VideoCard key={`wl-${video.id}`} video={video} onSelect={onSelectVideo} />
            ))}
          </div>
        )}
      </section>

      <div className="h-[1px] bg-outline-variant/20 my-xl"></div>

      {/* Playlists / Liked section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-lg mb-xl">
        {/* Playlists card */}
        <div className="bg-surface-container-low border border-outline-variant/10 rounded-2xl p-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-primary text-3xl">playlist_play</span>
              <h2 className="font-title-sm text-title-sm text-on-surface">Playlists</h2>
            </div>
            <p className="text-secondary text-body-md leading-relaxed mb-6">
              Create and manage playlists of your favorite tutorial guides, electronic music mixes, and cinema visual essays.
            </p>
          </div>
          <button className="bg-surface-container-highest hover:bg-surface-variant text-on-surface font-title-sm py-2 px-md rounded-lg border border-outline-variant/30 self-start transition-colors">
            + New Playlist
          </button>
        </div>

        {/* Liked videos snippet */}
        <div className="bg-surface-container-low border border-outline-variant/10 rounded-2xl p-lg">
          <div className="flex justify-between items-center mb-md">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary text-3xl">thumb_up</span>
              <h2 className="font-title-sm text-title-sm text-on-surface">Liked Videos</h2>
            </div>
            <span className="text-secondary text-metadata-sm">4 videos</span>
          </div>
          <div className="flex flex-col gap-sm">
            {likedVideos.map((video) => (
              <div 
                key={`liked-${video.id}`} 
                onClick={() => onSelectVideo(video)}
                className="flex items-center gap-md p-2 hover:bg-surface-container-high rounded-xl cursor-pointer transition-colors"
              >
                <div className="w-16 h-10 rounded-lg overflow-hidden shrink-0 bg-surface-container-low border border-outline-variant/10">
                  <img alt={video.title} className="w-full h-full object-cover" src={video.thumbnail} />
                </div>
                <div className="min-w-0">
                  <p className="font-title-sm text-title-sm truncate text-on-surface">{video.title}</p>
                  <p className="text-metadata-sm text-secondary mt-0.5 truncate">{video.channelName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
