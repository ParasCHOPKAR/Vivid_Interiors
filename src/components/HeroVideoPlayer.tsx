"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoItem {
  src: string;
  label: string;
}

const HERO_VIDEOS: VideoItem[] = [
  {
    src: "/video/Create_non_AI_video_6edf5a02_1080p_gwr_video_mvp.mp4",
    label: "Pune Turnkey Residence Walkthrough",
  },
  {
    src: "/video/Make_manual_room_video_65319ef5_1080p_gwr_video_mvp.mp4",
    label: "Master Suite & Room Execution",
  },
];

interface HeroVideoPlayerProps {
  poster?: string;
}

export default function HeroVideoPlayer({
  poster = "/drive-media/photos/1st-shoot/DSC05217.JPG",
}: HeroVideoPlayerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const transitioningRef = useRef(false);

  const video0Ref = useRef<HTMLVideoElement | null>(null);
  const video1Ref = useRef<HTMLVideoElement | null>(null);

  const getVideoRef = (index: number) => (index === 0 ? video0Ref : video1Ref);

  // Transition to specific video index with smooth crossfade
  const switchVideo = useCallback(
    (targetIndex: number) => {
      if (targetIndex === activeIndex && hasStarted) return;
      transitioningRef.current = true;

      const currentVideo = getVideoRef(activeIndex).current;
      const nextVideo = getVideoRef(targetIndex).current;

      if (nextVideo) {
        nextVideo.currentTime = 0;
        const playPromise = nextVideo.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Browser autoplay policy fallback
          });
        }
      }

      setActiveIndex(targetIndex);
      setProgress(0);

      // Allow transition to complete
      setTimeout(() => {
        if (currentVideo && currentVideo !== nextVideo) {
          currentVideo.pause();
        }
        transitioningRef.current = false;
      }, 1200);
    },
    [activeIndex, hasStarted]
  );

  // Initial autoplay on mount
  useEffect(() => {
    const firstVid = video0Ref.current;
    if (firstVid) {
      firstVid.currentTime = 0;
      const p = firstVid.play();
      if (p !== undefined) {
        p.then(() => setHasStarted(true)).catch(() => {
          // Autoplay was prevented; still marked as initialized
          setHasStarted(true);
        });
      }
    }
  }, []);

  // Timeupdate handler for active video: updates progress & crossfades before video ends
  const handleTimeUpdate = (index: number) => {
    if (index !== activeIndex) return;
    const vid = getVideoRef(index).current;
    if (!vid || !vid.duration) return;

    const current = vid.currentTime;
    const dur = vid.duration;
    setProgress((current / dur) * 100);

    // Crossfade trigger: 0.8s before the video reaches the end
    if (dur > 0 && dur - current <= 0.8 && !transitioningRef.current) {
      const nextIndex = (index + 1) % HERO_VIDEOS.length;
      switchVideo(nextIndex);
    }
  };

  // Fallback onEnded handler
  const handleEnded = (index: number) => {
    if (index === activeIndex && !transitioningRef.current) {
      const nextIndex = (index + 1) % HERO_VIDEOS.length;
      switchVideo(nextIndex);
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* ─── VIDEO 1 ─── */}
      <video
        ref={video0Ref}
        src={HERO_VIDEOS[0].src}
        poster={poster}
        muted
        playsInline
        autoPlay
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(0)}
        onEnded={() => handleEnded(0)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: activeIndex === 0 ? 2 : 1,
          opacity: activeIndex === 0 ? 1 : 0,
          transition: "opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          willChange: "opacity",
        }}
      />

      {/* ─── VIDEO 2 ─── */}
      <video
        ref={video1Ref}
        src={HERO_VIDEOS[1].src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(1)}
        onEnded={() => handleEnded(1)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: activeIndex === 1 ? 2 : 1,
          opacity: activeIndex === 1 ? 1 : 0,
          transition: "opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          willChange: "opacity",
        }}
      />

      {/* ─── ARCHITECTURAL CINEMA OVERLAYS ─── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(10, 10, 10, 0.82) 0%, rgba(10, 10, 10, 0.48) 55%, rgba(10, 10, 10, 0.2) 100%)",
          zIndex: 3,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(10, 10, 10, 0.88) 0%, rgba(10, 10, 10, 0.15) 30%, transparent 60%)",
          zIndex: 3,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

