import React, { useState } from "react";
import VideoCard from "../components/VideoCard";

export default function Trending({ videos, onSelectVideo }) {
  const [activeTab, setActiveTab] = useState("Now");

  const tabs = ["Now", "Gaming", "Music", "Tech"];

  const getTrendingVideos = () => {
    if (activeTab === "Now") {
      return videos.slice(0, 4); // General top videos
    }
    return videos.filter(v => v.category === activeTab);
  };

  const trendingVideos = getTrendingVideos();

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <div className="flex items-center gap-md mb-lg">
        <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container shrink-0 shadow-lg">
          <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
        </div>
        <div>
          <h1 className="font-headline-lg text-headline-lg mb-1">Trending</h1>
          <p className="text-secondary text-body-md">The most popular videos on StreamFlow right now.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-sm border-b border-outline-variant/10 mb-lg overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-title-sm text-title-sm pb-3 px-md border-b-2 transition-all duration-200 whitespace-nowrap focus:outline-none ${
              activeTab === tab
                ? "border-primary text-primary font-bold"
                : "border-transparent text-secondary hover:text-on-surface"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Trending Items List */}
      <div className="flex flex-col gap-md">
        {trendingVideos.length === 0 ? (
          <div className="bg-surface-container/20 border border-outline-variant/10 rounded-2xl p-xl text-center text-secondary py-16">
            <span className="material-symbols-outlined text-5xl mb-4 text-secondary/50">trending_up</span>
            <p className="font-title-sm">No trending videos in this category currently.</p>
          </div>
        ) : (
          trendingVideos.map((video) => (
            <div
              key={`trending-${video.id}`}
              onClick={() => onSelectVideo(video)}
              className="flex gap-md group cursor-pointer p-sm hover:bg-surface-container-low/50 rounded-2xl transition-all border border-transparent hover:border-outline-variant/10"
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
