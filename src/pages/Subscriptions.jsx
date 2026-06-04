import React from "react";
import VideoCard from "../components/VideoCard";

export default function Subscriptions({ videos, subscribedChannels, onSelectVideo }) {
  // Filter videos from subscribed channels
  const subscriptionVideos = videos.filter((video) =>
    subscribedChannels.includes(video.channelName)
  );

  // Channels avatar list mock
  const channelsList = [
    { name: "TechFlow Academy", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd2Y8gaxTIa3r3-ejh3-mlk9rbR-uAbzsZSAdwKcskfp3gh1vu5ApjZyHVQ6xImB70_j0xe9cMuqCMDaYHkn8gAZCCUA0OZZXZuCjnYrdmrpPSHJ68oQPf-VH3_eWoXygaERpRlLTqgZqTGHYQfBiiZz7VExDTb5tPaeUbCMOZtqpPr6d1Xmer_ipOX7lgF8QmUIkehiAPotglt9boNjA5UwKd9oqzNeqTJGTZ0u1FdNWXIi3kov_iruJTasHcnuYj43IVk_KztQ" },
    { name: "Wilderness Journals", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWrRatMHhqWb9uYqH2BwOrObHn9iMQlKAgpOz5U4MOS4mbsPFYL65TQk1zhLZlnXigyjvU4mrb8K8SqQ0AEfmvGau5IHSKQD0EU2N_KNBYlCUPkGyLo8Cw6NhSlPuT2CNvMV6JtDQXO13wiNrJ44Ckzd0epqVKksSOe5uw4lwDc1TVSjzdapyUO2WHQX2FR4Ud91c4fbdZoJciLnNQOjNNcS_euLTvDzARi3hczM12owTkXf7QMuWf5-zh1nOV-kxUA8FxZqYAKw" },
    { name: "Sonic Waves", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuByTEuXfFhggmOiuGCpe7Tu--1BajjrSMLUB0EWdWbl_tmeWaXf3CxcK6NFaR3Hye5SzPZVUXEsCVVa_8a7HDcS8Peh8jwQtCjWSXBS_N1H9B9EgYpWeqHoESIYYOIZmi0gT3UZTDrffFR4-ggWmpyEJxNmabgDQ5IuTf7ZE1S0thNaXHO1LJpJqDRD7iX0y4WSwfG8VT9mj-YFEseQfcROHPniO_DGLYObv3iAzYt9WcOXFeKGuTPGkk6lG7Sv8hxYhIrz7bxKMQ" },
    { name: "GameTheory Labs", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqJDsX5ZPHPnxl6M4iFouonyfv-lMFCjyIRkm5OlGv-fqD03Ab3yp-FsNZ49MN9xYE1M6NldVGhKQZlKnSa9P7P37ycW9YK3-qXcRWsXL2mlnWGZsHdnRf6S63_MAV-0nuv2SsaruRgRNu1but1r01yM2PK-2d1TwLQBIuiB2d-P3hnuWPFFtpC-7Auj2u7SVob3Zj4V4tJh3DFgziwhokt6g3JeQNb-_QX0YWs_CbbvOH5tek9HCVf2kiW8sOwoLOwiK7nIZN_w" },
    { name: "Culinary Masterclass", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2wvI5pk0WxqgQsb1nciaCTwY8DRJDTigcqH3CF_7SzoF3N1f3AZfFn78R1aebQFbsPTaixkK1g3el3KNm4pFfYY6SIYsIzzlUbrWy_j87k8bOCzHp-WwvvHLPkAsyhKu0w7POihtklz3MxH8RMK_Rt9XO7Eqv8hNUPG7YO2Vz69GLjLSsKK4lpQOmkJCjXv_Q0Qi2Xee6qyGkTz3Y95npnx9YN_ZfSSRVMYXJx3fEB-T0Up6j8z7f4F-iImEVWO-44oK0w4xq7Q" },
    { name: "Gadget Horizon", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3dfwde5aMT8_xHcRUnXol2cxCChoqXWpooVMzbjzhO1Hwg7RyhlhBtN10NRoVWwZs6NY5SiCTkTk1WyVWclaQQnpFsowqWaLGQZx4pOsL7Sm5-Kq6-px46x9yQAb9GHqtz0jxoByUScAea8NFdPcKcjRFdtoS_BRUN1Gsv2CpoSa0Dzp0j5EXkMaszo5R85kfHE9dayWREHGCgzGnWzRUVgISTzlo5zVTJATh7jlTrqEjk7X77BQCfBYr-Qk5hFduSd5zjgr6w" }
  ];

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <div className="flex justify-between items-center mb-lg">
        <h1 className="font-headline-lg text-headline-lg">Subscriptions</h1>
        <div className="flex gap-sm">
          <button className="flex items-center gap-xs text-primary font-title-sm hover:underline">
            <span className="material-symbols-outlined">grid_view</span> Grid
          </button>
          <button className="flex items-center gap-xs text-secondary font-title-sm hover:text-on-surface transition-colors">
            <span className="material-symbols-outlined">list</span> List
          </button>
        </div>
      </div>

      {/* Subscribed Channels Avatars List */}
      <div className="flex items-center gap-xl overflow-x-auto no-scrollbar pb-6 border-b border-outline-variant/10 mb-lg">
        {channelsList.map((chan) => {
          const active = subscribedChannels.includes(chan.name);
          return (
            <div key={chan.name} className="flex flex-col items-center shrink-0 cursor-pointer group">
              <div className={`w-16 h-16 rounded-full overflow-hidden border-2 p-0.5 transition-all duration-300 relative ${
                active ? "border-primary" : "border-outline-variant/30 group-hover:border-secondary"
              }`}>
                <img alt={chan.name} className="w-full h-full object-cover rounded-full" src={chan.avatar} />
                {active && (
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-primary rounded-full border-2 border-background flex items-center justify-center text-[8px] text-white">
                    ✓
                  </span>
                )}
              </div>
              <span className={`text-metadata-sm mt-2 text-center max-w-[90px] truncate ${
                active ? "text-primary font-bold" : "text-secondary group-hover:text-on-surface"
              }`}>
                {chan.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Subscription Videos Grid */}
      {subscriptionVideos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-secondary">
          <span className="material-symbols-outlined text-6xl mb-4">subscriptions</span>
          <h2 className="font-title-md text-title-md text-on-surface mb-2">No videos yet</h2>
          <p className="text-body-md text-center max-w-sm">
            Subscribe to channels to see their latest uploads here. Currently, you have unsubscribed from channels or they haven't uploaded.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter md:gap-lg">
          {subscriptionVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onSelect={onSelectVideo}
            />
          ))}
        </div>
      )}
    </div>
  );
}
