import React, { useState } from "react";
import { CATEGORIES } from "../mockData";

export default function UploadStudio({ onUploadVideo, navigateTo }) {
  const [fileSelected, setFileSelected] = useState(false);
  const [fileName, setFileName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Coding");
  const [duration, setDuration] = useState("10:00");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isPublishing, setIsPublishing] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileName(file.name);
      // Autofill title with file name (without extension)
      setTitle(file.name.replace(/\.[^/.]+$/, ""));
      setFileSelected(true);
      simulateUpload();
    }
  };

  const simulateUpload = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 100);
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsPublishing(true);

    // Mock publishing process
    setTimeout(() => {
      const newVideo = {
        id: `upload-${Date.now()}`,
        title: title,
        // Using a high-fidelity coding setup placeholder image
        thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoW7DQPm-f4qhvWtOxrE7ODMXUs8tlEf78qIFqNV4FOLJS5iptSNDUUCgaTipFToqZyEfsA4mIUpMIu7Cfi40N4Z0lFDDbFejB1tJ7nnsMMMJnH0Vf21idP6Id7q87HynXB1eptDYnZUURjP-1i5NlmCT2GzzZ49ASoHnC07FWmyaSCgEyo7Iqqw2FOZELey63uhkLnoUzWOm3ihjLL8iayhGR1PwTmN-Q4NUIAKsU9J_ylHmEmj5j1xbJ9UTUQNC3LJkOwtbS3g",
        duration: duration || "10:00",
        channelName: "You",
        channelAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFz6leaLoRy6S61hR7Z2njusTKBmlXxA9J-s50fQY4wT_NuQa1yJQySLOI8Vnm0V2qLaZsO-75-xLr_JLFkBgCcYc2iiRUCTU86umLl_U1_bnqJgEjzcytL3-GIQCzaw9t44A0RiIB2ZcKqxf3qq4HIwusK-E6Mp69oEGgGaq39j80BLaeXxohhBe6SJ5Z1q-XM8_Od_QRVbxnfYpywXLo8hw0jCA8gZsEXpxlhybRyi_rDjaOhVA_8meZapJpKAzgXCt4hfPQ0w",
        views: "0",
        timeAgo: "Just now",
        category: category,
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4", // Real video fallback stream
        description: description || "No description provided.",
        subscribers: "0",
        comments: []
      };

      if (onUploadVideo) {
        onUploadVideo(newVideo);
      }

      setIsPublishing(false);
      navigateTo("home");
    }, 800);
  };

  return (
    <div className="flex-1 w-full min-h-screen bg-background px-margin-mobile md:px-margin-desktop py-lg">
      <div className="flex justify-between items-center mb-lg border-b border-outline-variant/10 pb-md">
        <div>
          <h1 className="font-headline-lg text-headline-lg mb-1">Video Upload Studio</h1>
          <p className="text-secondary text-body-md">Upload clips and manage video metadata properties.</p>
        </div>
        <button
          onClick={() => navigateTo("home")}
          className="hover:bg-surface-container-highest rounded-full p-2 transition-colors flex items-center justify-center border border-outline-variant/10"
        >
          <span className="material-symbols-outlined text-on-surface">close</span>
        </button>
      </div>

      <div className="max-w-3xl mx-auto bg-surface-container-low border border-outline-variant/10 rounded-2xl p-lg md:p-xl shadow-2xl">
        {!fileSelected ? (
          /* Drag & Drop File Selector Panel */
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30 rounded-2xl py-20 px-md hover:border-primary/50 transition-all group relative cursor-pointer">
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <div className="w-20 h-20 rounded-full bg-surface-container-high flex items-center justify-center text-secondary mb-lg group-hover:text-primary group-hover:scale-105 transition-all">
              <span className="material-symbols-outlined text-[48px]">upload</span>
            </div>
            <h2 className="font-title-sm text-title-sm text-on-surface mb-2 font-bold select-none text-center">
              Drag and drop video files to upload
            </h2>
            <p className="text-metadata-sm text-secondary mb-xl select-none text-center">
              Your videos will remain private until you publish them.
            </p>
            <button className="bg-primary-container text-on-primary-container font-title-sm px-xl py-3 rounded-full font-bold pointer-events-none hover:brightness-110 transition-all shadow-lg">
              Select File
            </button>
          </div>
        ) : (
          /* Metadata input Form Panel */
          <form onSubmit={handlePublish} className="space-y-xl animate-[fadeIn_0.2s_ease-out]">
            {/* Upload Progress Bar */}
            <div className="bg-surface-container-high border border-outline-variant/15 p-md rounded-xl">
              <div className="flex justify-between text-metadata-sm font-medium mb-2">
                <span className="text-on-surface truncate pr-md font-bold">Uploading: {fileName}</span>
                <span className="text-primary shrink-0">{uploadProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-background/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>

            {/* Inputs Block */}
            <div className="space-y-lg">
              <div>
                <label className="block text-metadata-sm font-bold uppercase tracking-wider text-secondary mb-2">
                  Title (required)
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={uploadProgress < 100}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-md text-on-surface focus:outline-none focus:border-on-surface disabled:opacity-50 transition-all text-body-md"
                  placeholder="Add a title that describes your video"
                  type="text"
                  required
                />
              </div>

              <div>
                <label className="block text-metadata-sm font-bold uppercase tracking-wider text-secondary mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={uploadProgress < 100}
                  rows={4}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-md text-on-surface focus:outline-none focus:border-on-surface disabled:opacity-50 transition-all text-body-md"
                  placeholder="Tell viewers about your video"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div>
                  <label className="block text-metadata-sm font-bold uppercase tracking-wider text-secondary mb-2">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    disabled={uploadProgress < 100}
                    className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-md text-on-surface focus:outline-none focus:border-on-surface disabled:opacity-50 transition-all text-body-md"
                  >
                    {CATEGORIES.filter(c => c !== "All").map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-metadata-sm font-bold uppercase tracking-wider text-secondary mb-2">
                    Video Duration
                  </label>
                  <input
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    disabled={uploadProgress < 100}
                    className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-md text-on-surface focus:outline-none focus:border-on-surface disabled:opacity-50 transition-all text-body-md"
                    placeholder="e.g. 10:00"
                    type="text"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-md border-t border-outline-variant/15 pt-lg">
              <button
                type="button"
                onClick={() => setFileSelected(false)}
                className="text-on-surface px-lg py-2.5 rounded-xl hover:bg-surface-container transition-colors font-title-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={uploadProgress < 100 || isPublishing || !title.trim()}
                className="bg-primary-container text-on-primary-container px-xl py-2.5 rounded-xl font-bold hover:brightness-110 disabled:opacity-50 transition-all shadow-lg min-w-[100px] flex items-center justify-center"
              >
                {isPublishing ? (
                  <span className="material-symbols-outlined animate-spin text-[20px]">autorenew</span>
                ) : (
                  "Publish"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
