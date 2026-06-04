import React from "react";

export default function VideoCard({ video, onSelect }) {
  const handleClick = () => {
    if (onSelect) {
      onSelect(video);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer flex flex-col gap-sm video-card transition-all duration-300"
    >
      {/* Thumbnail block */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/10">
        <img
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={video.thumbnail}
          loading="lazy"
        />
        <span className="absolute bottom-2 right-2 bg-background/90 text-white font-metadata-sm text-metadata-sm px-1.5 py-0.5 rounded font-medium">
          {video.duration}
        </span>
        <div className="thumbnail-overlay absolute inset-0 bg-black/30 flex items-center justify-center">
          <span
            className="material-symbols-outlined text-white text-5xl transform scale-90 group-hover:scale-100 transition-transform duration-300"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            play_arrow
          </span>
        </div>
      </div>

      {/* Info details block */}
      <div className="flex gap-md pt-xs">
        <div className="w-9 h-9 shrink-0 rounded-full overflow-hidden bg-surface-container border border-outline-variant/10">
          <img
            alt={video.channelName}
            className="w-full h-full object-cover"
            src={video.channelAvatar}
          />
        </div>
        <div className="flex flex-col min-w-0">
          <h3 className="font-title-sm text-title-sm text-on-surface line-clamp-2 leading-tight group-hover:text-primary transition-colors duration-200">
            {video.title}
          </h3>
          <div className="mt-1 flex flex-col min-w-0">
            <span className="text-secondary text-body-md hover:text-on-surface transition-colors truncate">
              {video.channelName}
            </span>
            <span className="text-secondary font-metadata-sm text-metadata-sm mt-0.5">
              {video.views} views • {video.timeAgo}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
