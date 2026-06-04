import React, { useState } from "react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("Account");
  const [notifications, setNotifications] = useState({
    subscriptions: true,
    comments: true,
    mentions: false,
    activity: true
  });
  const [quality, setQuality] = useState("1080p");
  const [themeMode, setThemeMode] = useState("Dark");

  const tabs = ["Account", "Notifications", "Playback & Quality", "Privacy"];

  const toggleNotification = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <h1 className="font-headline-lg text-headline-lg mb-2">Settings</h1>
      <p className="text-secondary text-body-md mb-lg">Manage your account configurations and playback quality thresholds.</p>

      <div className="flex flex-col lg:flex-row gap-lg">
        {/* Left Column: Settings Navigation List */}
        <div className="w-full lg:w-64 shrink-0 flex flex-row lg:flex-col gap-xs overflow-x-auto lg:overflow-x-visible no-scrollbar pb-2 lg:pb-0 border-b lg:border-b-0 lg:border-r border-outline-variant/10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-left font-title-sm text-title-sm py-3 px-md rounded-lg transition-colors whitespace-nowrap lg:w-full shrink-0 ${
                activeTab === tab
                  ? "bg-surface-container-highest text-on-surface font-bold"
                  : "text-secondary hover:bg-surface-container hover:text-on-surface"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Right Column: Active Settings content */}
        <div className="flex-1 max-w-2xl bg-surface-container-low border border-outline-variant/10 rounded-2xl p-lg">
          {activeTab === "Account" && (
            <div className="space-y-xl animate-[fadeIn_0.15s_ease-out]">
              <div>
                <h2 className="font-title-md text-title-md text-on-surface mb-2 font-bold">Profile Info</h2>
                <div className="flex flex-col sm:flex-row gap-md items-center bg-surface-container/30 p-md rounded-xl border border-outline-variant/10 mt-md">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary-container shrink-0 border border-outline-variant/10">
                    <span className="material-symbols-outlined text-4xl">account_circle</span>
                  </div>
                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <p className="font-title-sm text-title-sm text-on-surface font-bold">Priyanshu Kumar</p>
                    <p className="text-metadata-sm text-secondary truncate mt-0.5">priyanshu@example.com</p>
                  </div>
                  <button className="bg-surface-container-highest hover:bg-surface-variant text-on-surface font-title-sm px-md py-2 rounded-lg border border-outline-variant/30 transition-colors">
                    Edit Profile
                  </button>
                </div>
              </div>

              <div className="h-[1px] bg-outline-variant/20"></div>

              <div>
                <h2 className="font-title-md text-title-md text-on-surface mb-md font-bold">Visual Themes</h2>
                <div className="flex justify-between items-center bg-surface-container/30 p-md rounded-xl border border-outline-variant/10">
                  <div>
                    <p className="font-title-sm text-title-sm text-on-surface font-bold">Theme Mode</p>
                    <p className="text-metadata-sm text-secondary mt-0.5">Adjust how StreamFlow displays on your device.</p>
                  </div>
                  <div className="flex gap-2">
                    {["Dark", "Light"].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setThemeMode(mode)}
                        className={`font-title-sm py-1.5 px-4 rounded-lg border transition-all duration-200 ${
                          themeMode === mode
                            ? "bg-primary text-on-secondary font-bold border-transparent"
                            : "bg-surface-container-low text-secondary border-outline-variant/30 hover:bg-surface-container-high"
                        }`}
                        disabled={mode === "Light"} // Force dark mode aesthetic compliance
                        title={mode === "Light" ? "Light mode is disabled for Cinematic Noir theme coherence." : ""}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Notifications" && (
            <div className="space-y-md animate-[fadeIn_0.15s_ease-out]">
              <h2 className="font-title-md text-title-md text-on-surface mb-lg font-bold">Notification Toggles</h2>
              
              {[
                { key: "subscriptions", title: "Channel Uploads", desc: "Get notifications when subscribed channels upload a video." },
                { key: "comments", title: "Comments Feed", desc: "Receive notifications about likes or replies on your comments." },
                { key: "mentions", title: "Mentions", desc: "Notify when other creators mention your profile alias (@)." },
                { key: "activity", title: "Channel Recommendations", desc: "Get suggestions based on previously watched videos." }
              ].map((item) => (
                <div key={item.key} className="flex justify-between items-start py-sm border-b border-outline-variant/10">
                  <div className="flex-1 pr-4">
                    <p className="font-title-sm text-title-sm text-on-surface font-bold">{item.title}</p>
                    <p className="text-metadata-sm text-secondary mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => toggleNotification(item.key)}
                    className={`w-12 h-6 rounded-full relative transition-colors duration-300 shrink-0 ${
                      notifications[item.key] ? "bg-primary-container" : "bg-surface-container-highest"
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all duration-300 ${
                      notifications[item.key] ? "left-6.5" : "left-0.5"
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Playback & Quality" && (
            <div className="space-y-xl animate-[fadeIn_0.15s_ease-out]">
              <div>
                <h2 className="font-title-md text-title-md text-on-surface mb-sm font-bold">Default Stream Quality</h2>
                <p className="text-metadata-sm text-secondary mb-md">Select your preferred default quality threshold for streaming playback.</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm">
                  {["2160p (4K)", "1080p (FHD)", "720p (HD)", "Auto"].map((q) => (
                    <button
                      key={q}
                      onClick={() => setQuality(q)}
                      className={`font-title-sm py-3 px-sm rounded-xl border text-center transition-all ${
                        quality === q
                          ? "bg-primary-container text-on-primary-container font-bold border-transparent"
                          : "bg-surface-container-high text-secondary border-outline-variant/30 hover:bg-surface-variant/20"
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-[1px] bg-outline-variant/20"></div>

              <div>
                <h2 className="font-title-md text-title-md text-on-surface mb-sm font-bold">Controls Overlay</h2>
                <div className="flex justify-between items-center py-2">
                  <div>
                    <p className="font-title-sm text-title-sm text-on-surface font-bold">Auto-Play Next Video</p>
                    <p className="text-metadata-sm text-secondary mt-0.5">Toggle auto playback for subsequent recommended list items.</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-primary-container relative shrink-0">
                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-6.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Privacy" && (
            <div className="space-y-md animate-[fadeIn_0.15s_ease-out]">
              <h2 className="font-title-md text-title-md text-on-surface mb-md font-bold">Account Privacy Control</h2>
              <p className="text-secondary text-body-md mb-lg">Manage search histories, content tracking parameters, and cookies.</p>
              
              <div className="flex justify-between items-center py-sm border-b border-outline-variant/10">
                <div>
                  <p className="font-title-sm text-title-sm text-on-surface font-bold">Keep Subscriptions Private</p>
                  <p className="text-metadata-sm text-secondary mt-0.5">Hide your subscribed channels list on your public channel overview page.</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-primary-container relative shrink-0">
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-6.5" />
                </button>
              </div>
              <div className="flex justify-between items-center py-sm">
                <div>
                  <p className="font-title-sm text-title-sm text-on-surface font-bold">Block Personalized Ads</p>
                  <p className="text-metadata-sm text-secondary mt-0.5">Prevent browser metadata collection for personalized recommendations.</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-surface-container-highest relative shrink-0">
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
