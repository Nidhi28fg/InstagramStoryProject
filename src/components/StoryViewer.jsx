import { useEffect, useState, useRef, useCallback } from 'react';

const STORY_DURATION_MS = 5000;

export default function StoryViewer({ stories, initialIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPaused, setIsPaused] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Progress tracking
  const [progress, setProgress] = useState(0);

  const progressRef = useRef(0);
  const startTimeRef = useRef(null);
  const rafRef = useRef(null);
  const pausedTimeRef = useRef(0);
  const containerRef = useRef(null);
  const pointerDownTimeRef = useRef(0);
  console.log(stories);

  const story = stories[currentIndex];

  const nextStory = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onClose();
    }
  }, [currentIndex, stories.length, onClose]);

  const prevStory = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      // restart current by resetting progress
      progressRef.current = 0;
      setProgress(0);
      pausedTimeRef.current = 0;
      startTimeRef.current = performance.now();
    }
  }, [currentIndex]);

  // Handle Image Loading
  useEffect(() => {
    setIsImageLoaded(false);
    progressRef.current = 0;
    setProgress(0);
    pausedTimeRef.current = 0;

    cancelAnimationFrame(rafRef.current);

    const img = new Image();
    img.onload = () => {
      setIsImageLoaded(true);
      startTimeRef.current = performance.now();
    };
    img.src = story.imageUrl;
  }, [currentIndex, story.imageUrl]);

  // Main animation loop
  useEffect(() => {
    if (!isImageLoaded || isPaused) {
      if (isPaused) {
        // Stop animation and accumulate paused time implicitly
        startTimeRef.current = null;
      }
      return;
    }

    if (!startTimeRef.current) {
      // Resuming
      startTimeRef.current = performance.now() - pausedTimeRef.current;
    }

    const animate = (time) => {
      const elapsed = time - startTimeRef.current;
      const pct = Math.min((elapsed / STORY_DURATION_MS) * 100, 100);

      progressRef.current = pct;
      setProgress(pct);

      if (pct < 100) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        nextStory();
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (isPaused && startTimeRef.current) {
        pausedTimeRef.current = performance.now() - startTimeRef.current;
      }
    };
  }, [isImageLoaded, isPaused, nextStory]);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    setIsPaused(true);
    pointerDownTimeRef.current = performance.now();
  };

  const handlePointerUp = (e) => {
    setIsPaused(false);
    const duration = performance.now() - pointerDownTimeRef.current;

    // Quick tap for navigation
    if (duration < 250) {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;

      if (x < rect.width * 0.3) {
        prevStory();
      } else {
        nextStory();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 bg-[#111] z-50 flex flex-col transition-all duration-300 transform origin-bottom ${currentIndex >= 0 ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
    >
      {/* Progress Bars */}
      <div className="flex px-2 pt-6 pb-2 gap-1 absolute top-0 left-0 w-full z-40 bg-gradient-to-b from-black/60 to-transparent">

        {story.imageUrl.map((_, i) => {

          let width = "0%";
          if (i < currentIndex) width = "100%";
          if (i === currentIndex) width = `${progress}%`;

          return (
            <div key={i} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-white transition-none origin-left" style={{ width }} />
            </div>
          );
        })}
      </div>

      {/* Header */}
      <header className="absolute top-8 left-0 w-full px-3 py-2 flex justify-between items-center z-40 text-white drop-shadow-md pointer-events-none">
        <div className="flex items-center gap-2.5">
          <img src={story.avatarUrl} alt="" className="w-8 h-8 rounded-full border border-white/20 object-cover" />
          <span className="text-sm font-semibold drop-shadow-md">{story.user}</span>
          <span className="text-sm text-white/70 drop-shadow-md">2h</span>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="p-1 drop-shadow-md pointer-events-auto">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </header>

      {/* Interaction Layer (Captures Touches) */}
      <div
        className="absolute inset-0 z-30 select-none touch-none"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
      />

      {/* Media Layer */}
      <div className="relative flex-1 flex justify-center items-center overflow-hidden pointer-events-none bg-black">
        <img
          src={story.imageUrl}
          alt="Story"
          draggable="false"
          className="w-full h-full object-cover select-none"
          style={{ opacity: isImageLoaded ? 1 : 0, transition: 'opacity 0.2s' }}
        />

        {/* Loader */}
        {!isImageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-black">
            <div className="w-8 h-8 border-[3px] border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
}
