import React, { useState } from "react";
import VideoCard from "../components/VideoCard";
import { CATEGORIES } from "../mockData";

export default function Home({ videos, onSelectVideo }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredVideos = selectedCategory === "All"
    ? videos
    : videos.filter(video => video.category === selectedCategory);

  return (
    <div className="flex-1 w-full min-h-screen bg-background">
      {/* Category Pills Wrapper */}
      <div className="sticky top-16 z-40 glass-header px-margin-mobile md:px-margin-desktop py-3 border-b border-outline-variant/10">
        <div className="flex items-center gap-sm overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-md py-1.5 rounded-lg font-title-sm text-title-sm whitespace-nowrap transition-colors border duration-200 ${
                selectedCategory === cat
                  ? "bg-on-surface text-surface border-transparent"
                  : "bg-surface-container hover:bg-surface-container-high text-on-surface border-outline-variant/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      <div className="px-margin-mobile md:px-margin-desktop py-lg">
        {filteredVideos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-secondary">
            <span className="material-symbols-outlined text-5xl mb-4">video_library</span>
            <p className="font-title-sm">No videos found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter md:gap-lg">
            {filteredVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onSelect={onSelectVideo}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
