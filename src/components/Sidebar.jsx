import React from "react";

export default function Sidebar({ currentView, navigateTo, isCollapsed }) {
  const primaryLinks = [
    { view: "home", label: "Home", icon: "home", fill: true },
    { view: "shorts", label: "Shorts", icon: "bolt", fill: false },
    { view: "subscriptions", label: "Subscriptions", icon: "subscriptions", fill: false },
  ];

  const libraryLinks = [
    { view: "history", label: "History", icon: "history" },
    { view: "upload", label: "Your Videos", icon: "video_library" },
    { view: "watch-later", label: "Watch Later", icon: "schedule" },
    { view: "trending", label: "Trending", icon: "trending_up" },
  ];

  const isLinkActive = (view) => currentView === view;

  return (
    <aside
      className={`docked left-0 h-[calc(100vh-64px)] hidden md:flex flex-col sticky top-16 bg-background p-sm shrink-0 border-r border-outline-variant/10 overflow-y-auto transition-all duration-300 ${
        isCollapsed ? "w-[72px]" : "w-[240px]"
      }`}
      id="main-sidebar"
    >
      <nav className="flex flex-col gap-xs">
        {primaryLinks.map((link) => (
          <button
            key={link.view}
            onClick={() => navigateTo(link.view)}
            className={`w-full rounded-lg flex items-center gap-md px-md py-3 transition-all duration-200 ease-in-out text-left ${
              isLinkActive(link.view)
                ? "bg-surface-container-highest text-on-surface font-bold"
                : "text-secondary hover:bg-surface-container hover:text-on-surface"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontVariationSettings: `'FILL' ${
                  isLinkActive(link.view) || link.fill ? "1" : "0"
                }`,
              }}
            >
              {link.icon}
            </span>
            {!isCollapsed && <span className="font-body-md text-body-md truncate">{link.label}</span>}
          </button>
        ))}

        {!isCollapsed && (
          <>
            <div className="h-[1px] bg-outline-variant/30 my-sm mx-md"></div>
            <div className="px-md py-2 text-on-surface/50 font-bold font-title-sm text-title-sm uppercase tracking-widest text-[10px]">
              Library
            </div>
          </>
        )}

        {libraryLinks.map((link) => (
          <button
            key={link.view}
            onClick={() => navigateTo(link.view)}
            className={`w-full rounded-lg flex items-center gap-md px-md py-3 transition-all duration-200 ease-in-out text-left ${
              isLinkActive(link.view)
                ? "bg-surface-container-highest text-on-surface font-bold"
                : "text-secondary hover:bg-surface-container hover:text-on-surface"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontVariationSettings: `'FILL' ${isLinkActive(link.view) ? "1" : "0"}`,
              }}
            >
              {link.icon}
            </span>
            {!isCollapsed && <span className="font-body-md text-body-md truncate">{link.label}</span>}
          </button>
        ))}

        <div className="h-[1px] bg-outline-variant/30 my-sm mx-md"></div>

        <button
          onClick={() => navigateTo("settings")}
          className={`w-full rounded-lg flex items-center gap-md px-md py-3 transition-all duration-200 ease-in-out text-left mt-auto ${
            isLinkActive("settings")
              ? "bg-surface-container-highest text-on-surface font-bold"
              : "text-secondary hover:bg-surface-container hover:text-on-surface"
          }`}
        >
          <span
            className="material-symbols-outlined"
            style={{
              fontVariationSettings: `'FILL' ${isLinkActive("settings") ? "1" : "0"}`,
            }}
          >
            settings
          </span>
          {!isCollapsed && <span className="font-body-md text-body-md truncate">Settings</span>}
        </button>
      </nav>
    </aside>
  );
}
