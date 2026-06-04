import React from "react";

export default function Search({ query, videos, onSelectVideo }) {
  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(query.toLowerCase()) ||
    video.channelName.toLowerCase().includes(query.toLowerCase()) ||
    video.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <div className="mb-lg">
        <p className="text-secondary text-body-md">
          Search results for: <span className="text-on-surface font-bold">"{query}"</span>
        </p>
        <p className="text-secondary text-metadata-sm mt-1">{filteredVideos.length} videos found</p>
      </div>

      {/* Filter chips (Stitch template design filter chips) */}
      <div className="flex gap-sm border-b border-outline-variant/10 pb-md mb-lg overflow-x-auto no-scrollbar">
        <button className="flex items-center gap-xs bg-surface-container text-on-surface px-md py-1.5 rounded-lg text-metadata-sm font-bold border border-outline-variant/30 hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-[16px]">tune</span> Filters
        </button>
        <button className="bg-surface-container-highest text-on-surface px-md py-1.5 rounded-lg text-metadata-sm font-bold">
          Anytime
        </button>
        <button className="bg-surface-container hover:bg-surface-container-high text-secondary hover:text-on-surface transition-colors px-md py-1.5 rounded-lg text-metadata-sm font-bold border border-outline-variant/10">
          Video
        </button>
        <button className="bg-surface-container hover:bg-surface-container-high text-secondary hover:text-on-surface transition-colors px-md py-1.5 rounded-lg text-metadata-sm font-bold border border-outline-variant/10">
          Short Duration (&lt; 4m)
        </button>
      </div>

      {/* Search Items list */}
      <div className="flex flex-col gap-md">
        {filteredVideos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-secondary">
            <span className="material-symbols-outlined text-6xl mb-4 text-secondary/35">search_off</span>
            <h2 className="font-title-md text-title-md text-on-surface mb-2">No results found</h2>
            <p className="text-body-md text-center max-w-sm">
              Try checking your spelling or use different keywords to search the StreamFlow catalog.
            </p>
          </div>
        ) : (
          filteredVideos.map((video) => (
            <div
              key={`search-${video.id}`}
              onClick={() => onSelectVideo(video)}
              className="flex gap-md group cursor-pointer p-sm hover:bg-surface-container-low/50 rounded-2xl transition-all border border-transparent hover:border-outline-variant/10"
            >
              {/* Thumbnail */}
              <div className="relative w-48 sm:w-64 aspect-video rounded-xl overflow-hidden bg-surface-container-low shrink-0 border border-outline-variant/10">
                <img alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={video.thumbnail} />
                <span className="absolute bottom-2 right-2 bg-background/90 text-white font-metadata-sm text-metadata-sm px-1.5 py-0.5 rounded">
                  {video.duration}
                </span>
              </div>
              {/* Details */}
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <h3 className="font-title-sm text-title-sm md:text-title-md text-on-surface line-clamp-2 leading-tight group-hover:text-primary transition-colors duration-200">
                  {video.title}
                </h3>
                <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:gap-md">
                  <div className="flex items-center gap-sm">
                    <div className="w-6 h-6 rounded-full overflow-hidden bg-surface-container border border-outline-variant/10 shrink-0">
                      <img alt={video.channelName} className="w-full h-full object-cover" src={video.channelAvatar} />
                    </div>
                    <span className="text-secondary text-body-md hover:text-on-surface transition-colors truncate max-w-[150px]">
                      {video.channelName}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-outline-variant">•</span>
                  <span className="text-secondary font-metadata-sm text-metadata-sm">
                    {video.views} views • {video.timeAgo}
                  </span>
                </div>
                <p className="text-secondary text-body-md line-clamp-2 mt-2 hidden sm:block">
                  {video.description}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
