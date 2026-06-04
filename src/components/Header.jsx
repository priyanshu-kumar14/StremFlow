import React, { useState, useEffect, useRef } from "react";

export default function Header({ toggleSidebar, onSearch, currentView, navigateTo }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const popoverRef = useRef(null);
  const btnRef = useRef(null);

  // Close notifications popover on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target) &&
        btnRef.current &&
        !btnRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const notifications = [
    {
      id: 1,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd2Y8gaxTIa3r3-ejh3-mlk9rbR-uAbzsZSAdwKcskfp3gh1vu5ApjZyHVQ6xImB70_j0xe9cMuqCMDaYHkn8gAZCCUA0OZZXZuCjnYrdmrpPSHJ68oQPf-VH3_eWoXygaERpRlLTqgZqTGHYQfBiiZz7VExDTb5tPaeUbCMOZtqpPr6d1Xmer_ipOX7lgF8QmUIkehiAPotglt9boNjA5UwKd9oqzNeqTJGTZ0u1FdNWXIi3kov_iruJTasHcnuYj43IVk_KztQ",
      title: "Cinephile Studio",
      content: "uploaded: The Future of Cinema",
      time: "Just now",
      unread: true
    },
    {
      id: 2,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuByTEuXfFhggmOiuGCpe7Tu--1BajjrSMLUB0EWdWbl_tmeWaXf3CxcK6NFaR3Hye5SzPZVUXEsCVVa_8a7HDcS8Peh8jwQtCjWSXBS_N1H9B9EgYpWeqHoESIYYOIZmi0gT3UZTDrffFR4-ggWmpyEJxNmabgDQ5IuTf7ZE1S0thNaXHO1LJpJqDRD7iX0y4WSwfG8VT9mj-YFEseQfcROHPniO_DGLYObv3iAzYt9WcOXFeKGuTPGkk6lG7Sv8hxYhIrz7bxKMQ",
      title: "Marcus Thorne",
      content: "mentioned you in a comment",
      time: "15 minutes ago",
      unread: true
    }
  ];

  return (
    <header className="docked full-width top-0 sticky z-50 glass-header flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop h-16 border-b border-outline-variant/30">
      {/* Left section: Toggle Menu & Brand */}
      <div className="flex items-center gap-md">
        <button
          onClick={toggleSidebar}
          className="hover:bg-surface-container-highest rounded-full p-2 transition-colors active:scale-90 hover:text-primary"
          id="sidebar-toggle-btn"
        >
          <span className="material-symbols-outlined text-on-surface">menu</span>
        </button>
        <div 
          onClick={() => navigateTo("home")}
          className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-primary tracking-tighter cursor-pointer select-none"
        >
          StreamFlow
        </div>
      </div>

      {/* Middle section: Search bar (desktop only) */}
      <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-2xl px-xl">
        <div className="relative w-full group transition-all duration-300">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-secondary">search</span>
          </div>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container border border-outline-variant rounded-full py-2 pl-12 pr-4 text-on-surface focus:outline-none focus:border-on-surface focus:ring-1 focus:ring-on-surface transition-all placeholder:text-secondary"
            placeholder="Search content..."
            type="text"
          />
        </div>
      </form>

      {/* Right section: Actions & Profile */}
      <div className="flex items-center gap-sm md:gap-md">
        <button 
          onClick={() => navigateTo("upload")}
          className={`hover:bg-surface-container-highest rounded-full p-2 transition-colors scale-95 active:scale-90 ${currentView === 'upload' ? 'text-primary' : ''}`}
          title="Upload Video"
        >
          <span className="material-symbols-outlined text-on-surface">add_box</span>
        </button>
        
        {/* Notifications button */}
        <div className="relative">
          <button
            ref={btnRef}
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="hover:bg-surface-container-highest rounded-full p-2 transition-colors scale-95 active:scale-90"
            id="notification-btn"
          >
            <span className="material-symbols-outlined text-on-surface">notifications</span>
          </button>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-container rounded-full"></span>
          
          {/* Notifications Dropdown */}
          {notificationsOpen && (
            <div
              ref={popoverRef}
              id="notification-popover"
              className="absolute right-0 top-full mt-2 w-80 bg-surface-container-low border border-outline-variant rounded-xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl animate-[fadeIn_0.15s_ease-out]"
            >
              <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low/80">
                <h2 className="font-title-sm text-on-surface">Notifications</h2>
                <button className="hover:bg-surface-container-highest rounded-full p-1 transition-colors">
                  <span 
                    onClick={() => navigateTo("settings")}
                    className="material-symbols-outlined text-secondary text-body-md"
                  >
                    settings
                  </span>
                </button>
              </div>
              <div className="max-h-[400px] overflow-y-auto no-scrollbar">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-md flex gap-md hover:bg-surface-container-highest cursor-pointer transition-colors border-b border-outline-variant/30"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-full overflow-hidden bg-surface-container">
                      <img src={n.avatar} className="w-full h-full object-cover" alt={n.title} />
                    </div>
                    <div className="flex-1">
                      <p className="text-body-md text-on-surface line-clamp-2">
                        <span className="font-bold">{n.title}</span> {n.content}
                      </p>
                      <p className="text-metadata-sm text-secondary mt-1">{n.time}</p>
                    </div>
                    {n.unread && (
                      <div className="w-2 h-2 bg-primary-container rounded-full mt-2 shrink-0"></div>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex border-t border-outline-variant bg-surface-container-low/80">
                <button 
                  onClick={() => {
                    setNotificationsOpen(false);
                    navigateTo("library");
                  }} 
                  className="flex-1 p-3 text-center text-primary font-title-sm hover:bg-surface-container-highest transition-colors"
                >
                  All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <button
          onClick={() => navigateTo("settings")}
          className="hover:bg-surface-container-highest rounded-full transition-colors scale-95 active:scale-90"
        >
          <span className="material-symbols-outlined text-on-surface text-3xl">account_circle</span>
        </button>
      </div>
    </header>
  );
}
