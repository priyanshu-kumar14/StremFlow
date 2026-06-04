import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Shorts from "./pages/Shorts";
import Subscriptions from "./pages/Subscriptions";
import Library from "./pages/Library";
import History from "./pages/History";
import WatchLater from "./pages/WatchLater";
import Trending from "./pages/Trending";
import Search from "./pages/Search";
import Settings from "./pages/Settings";
import UploadStudio from "./pages/UploadStudio";
import { INITIAL_VIDEOS } from "./mockData";

export default function App() {
  // Global Navigation & Views State
  const [currentView, setCurrentView] = useState("home");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // App Level Data State
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [subscribedChannels, setSubscribedChannels] = useState([
    "TechFlow Academy",
    "Wilderness Journals",
    "Sonic Waves",
  ]);
  const [history, setHistory] = useState([INITIAL_VIDEOS[2], INITIAL_VIDEOS[5]]); // Initial history items
  const [watchLater, setWatchLater] = useState([INITIAL_VIDEOS[1], INITIAL_VIDEOS[4]]); // Initial watch later items

  // Actions
  const handleSelectVideo = (video) => {
    setSelectedVideo(video);
    setCurrentView("watch");
    
    // Add to history if not already first item
    setHistory((prev) => {
      const filtered = prev.filter((v) => v.id !== video.id);
      return [video, ...filtered];
    });
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentView("search");
  };

  const handleToggleSubscribe = (channelName) => {
    setSubscribedChannels((prev) =>
      prev.includes(channelName)
        ? prev.filter((name) => name !== channelName)
        : [...prev, channelName]
    );
  };

  const isChannelSubscribed = (channelName) => {
    return subscribedChannels.includes(channelName);
  };

  const handleAddComment = (videoId, newComment) => {
    setVideos((prevVideos) =>
      prevVideos.map((v) => {
        if (v.id === videoId) {
          const updatedComments = [newComment, ...(v.comments || [])];
          // Update the selected video state in real time as well if active
          if (selectedVideo && selectedVideo.id === videoId) {
            setSelectedVideo({ ...selectedVideo, comments: updatedComments });
          }
          return { ...v, comments: updatedComments };
        }
        return v;
      })
    );
  };

  const handleUploadVideo = (newVideo) => {
    setVideos((prev) => [newVideo, ...prev]);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleRemoveFromWatchLater = (videoId) => {
    setWatchLater((prev) => prev.filter((v) => v.id !== videoId));
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    // Scroll window back to top on navigation
    window.scrollTo({ top: 0 });
  };

  const renderView = () => {
    switch (currentView) {
      case "home":
        return <Home videos={videos} onSelectVideo={handleSelectVideo} />;
      case "watch":
        return (
          <Watch
            video={selectedVideo || videos[0]}
            videos={videos}
            onSelectVideo={handleSelectVideo}
            onToggleSubscribe={handleToggleSubscribe}
            isSubscribed={isChannelSubscribed(selectedVideo?.channelName || videos[0].channelName)}
            onAddComment={handleAddComment}
          />
        );
      case "shorts":
        return (
          <Shorts
            onToggleSubscribe={handleToggleSubscribe}
            isSubscribed={isChannelSubscribed}
          />
        );
      case "subscriptions":
        return (
          <Subscriptions
            videos={videos}
            subscribedChannels={subscribedChannels}
            onSelectVideo={handleSelectVideo}
          />
        );
      case "library":
        return (
          <Library
            history={history}
            watchLater={watchLater}
            videos={videos}
            onSelectVideo={handleSelectVideo}
            navigateTo={navigateTo}
          />
        );
      case "history":
        return (
          <History
            history={history}
            onSelectVideo={handleSelectVideo}
            onClearHistory={handleClearHistory}
          />
        );
      case "watch-later":
        return (
          <WatchLater
            watchLater={watchLater}
            onSelectVideo={handleSelectVideo}
            onRemoveFromWatchLater={handleRemoveFromWatchLater}
          />
        );
      case "trending":
        return <Trending videos={videos} onSelectVideo={handleSelectVideo} />;
      case "search":
        return <Search query={searchQuery} videos={videos} onSelectVideo={handleSelectVideo} />;
      case "settings":
        return <Settings />;
      case "upload":
        return <UploadStudio onUploadVideo={handleUploadVideo} navigateTo={navigateTo} />;
      default:
        return <Home videos={videos} onSelectVideo={handleSelectVideo} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface">
      {/* Top Navigation Bar */}
      <Header
        toggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        onSearch={handleSearch}
        currentView={currentView}
        navigateTo={navigateTo}
      />

      {/* Main Body Layout */}
      <div className="flex flex-1">
        {/* Sticky Sidebar Navigation (desktops only) */}
        {currentView !== "shorts" && (
          <Sidebar
            currentView={currentView}
            navigateTo={navigateTo}
            isCollapsed={sidebarCollapsed}
          />
        )}

        {/* Page Content Canvas */}
        <div className="flex-1 w-full bg-background pb-16 md:pb-0">
          {renderView()}
        </div>
      </div>

      {/* Mobile Navigation Bar (bottom footer, hidden on desktop) */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-xl border-t border-outline-variant/10 flex items-center justify-around px-margin-mobile z-50">
        <button
          onClick={() => navigateTo("home")}
          className={`flex flex-col items-center gap-1 ${currentView === "home" ? "text-primary" : "text-secondary"}`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === "home" ? "'FILL' 1" : "'FILL' 0" }}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button
          onClick={() => navigateTo("shorts")}
          className={`flex flex-col items-center gap-1 ${currentView === "shorts" ? "text-primary" : "text-secondary"}`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === "shorts" ? "'FILL' 1" : "'FILL' 0" }}>bolt</span>
          <span className="text-[10px] font-bold">Shorts</span>
        </button>
        <button
          onClick={() => navigateTo("upload")}
          className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center text-secondary hover:text-primary transition-colors bg-surface-container/50"
        >
          <span className="material-symbols-outlined text-[24px]">add</span>
        </button>
        <button
          onClick={() => navigateTo("subscriptions")}
          className={`flex flex-col items-center gap-1 ${currentView === "subscriptions" ? "text-primary" : "text-secondary"}`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === "subscriptions" ? "'FILL' 1" : "'FILL' 0" }}>subscriptions</span>
          <span className="text-[10px] font-bold">Subs</span>
        </button>
        <button
          onClick={() => navigateTo("library")}
          className={`flex flex-col items-center gap-1 ${currentView === "library" ? "text-primary" : "text-secondary"}`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === "library" ? "'FILL' 1" : "'FILL' 0" }}>video_library</span>
          <span className="text-[10px] font-bold">Library</span>
        </button>
      </footer>
    </div>
  );
}
