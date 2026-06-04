import React, { useState } from "react";

export default function History({ history, onSelectVideo, onClearHistory }) {
  const [historySearch, setHistorySearch] = useState("");

  const filteredHistory = history.filter(video =>
    video.title.toLowerCase().includes(historySearch.toLowerCase()) ||
    video.channelName.toLowerCase().includes(historySearch.toLowerCase())
  );

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <div className="flex flex-col md:flex-row gap-lg justify-between items-start mb-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg mb-2">Watch History</h1>
          <p className="text-secondary text-body-md">Manage your previously watched content on StreamFlow.</p>
        </div>
        <div className="flex gap-sm self-stretch md:self-auto">
          <button 
            onClick={onClearHistory}
            className="flex-1 md:flex-initial bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm py-2 px-md rounded-lg border border-outline-variant/30 transition-colors flex items-center justify-center gap-xs"
          >
            <span className="material-symbols-outlined text-[20px]">delete</span> Clear History
          </button>
          <button className="flex-1 md:flex-initial bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm py-2 px-md rounded-lg border border-outline-variant/30 transition-colors flex items-center justify-center gap-xs">
            <span className="material-symbols-outlined text-[20px]">pause</span> Pause History
          </button>
        </div>
      </div>

      {/* History Layout splits into left list and right control search sidebar */}
      <div className="flex flex-col lg:flex-row gap-lg">
        {/* Left Column: History Items */}
        <div className="flex-1 flex flex-col gap-md">
          {filteredHistory.length === 0 ? (
            <div className="bg-surface-container/20 border border-outline-variant/10 rounded-2xl p-xl text-center text-secondary py-16">
              <span className="material-symbols-outlined text-5xl mb-4 text-secondary/50">history</span>
              <p className="font-title-sm">No watch history matches your search.</p>
            </div>
          ) : (
            filteredHistory.map((video) => (
              <div
                key={`hist-list-${video.id}`}
                onClick={() => onSelectVideo(video)}
                className="flex gap-md group cursor-pointer p-sm hover:bg-surface-container-low/50 rounded-2xl transition-colors duration-200 border border-transparent hover:border-outline-variant/10"
              >
                {/* Thumbnail */}
                <div className="relative w-48 sm:w-56 aspect-video rounded-xl overflow-hidden bg-surface-container-low shrink-0 border border-outline-variant/10">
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
                    <span className="text-secondary text-body-md hover:text-on-surface transition-colors truncate max-w-[150px]">
                      {video.channelName}
                    </span>
                    <span className="hidden sm:inline text-outline-variant">•</span>
                    <span className="text-secondary font-metadata-sm text-metadata-sm">
                      {video.views} views • watched recently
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

        {/* Right Column: Search bar sidebar */}
        <aside className="w-full lg:w-80 shrink-0">
          <div className="bg-surface-container-low border border-outline-variant/10 rounded-2xl p-md sticky top-24">
            <h2 className="font-title-sm text-title-sm mb-md text-on-surface font-bold">Search watch history</h2>
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-secondary">
                <span className="material-symbols-outlined">search</span>
              </span>
              <input
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 pl-10 pr-4 text-on-surface focus:outline-none focus:border-on-surface transition-all placeholder:text-secondary text-body-md"
                placeholder="Search history..."
                type="text"
              />
            </div>
            <div className="mt-md border-t border-outline-variant/30 pt-md">
              <p className="text-metadata-sm text-secondary leading-relaxed">
                Watch history shows your previously watched clips and music compilations. Search by video title or creator channel.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
