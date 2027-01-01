// Helper di scorrimento video / keyframe più fluido con punti di riferimento multipli
export const VIDEO_SCROLL_KEYFRAMES = [
  0.00, 0.06, 0.12, 0.18, 0.24, 0.30, 0.36, 0.42,
  0.48, 0.54, 0.60, 0.66, 0.72, 0.78, 0.84, 0.90, 0.95, 1.00
];

export function attachSmoothScrollVideo(videoEl, options = {}) {
  if (!videoEl) return () => {};
  const lerpFactor = options.lerp ?? 0.14;
  const keyframes = options.keyframes ?? VIDEO_SCROLL_KEYFRAMES;

  let targetProgress = 0;
  let currentProgress = 0;
  let rafId = null;
  let isSeeking = false;

  const snapToKeyframe = (p) => {
    if (!options.snap) return p;
    let closest = keyframes[0];
    let minDiff = Math.abs(p - closest);
    for (const kf of keyframes) {
      const diff = Math.abs(p - kf);
      if (diff < minDiff) {
        minDiff = diff;
        closest = kf;
      }
    }
    return minDiff < 0.015 ? closest : p;
  };

  const updateTarget = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const raw = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    targetProgress = snapToKeyframe(raw);
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const tick = () => {
    rafId = null;
    currentProgress += (targetProgress - currentProgress) * lerpFactor;
    if (Math.abs(targetProgress - currentProgress) < 0.0008) {
      currentProgress = targetProgress;
    }

    if (videoEl.readyState >= 2 && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
      const desiredTime = currentProgress * videoEl.duration;
      const canSeek = typeof videoEl.fastSeek === 'function';
      if (!isSeeking && Math.abs(videoEl.currentTime - desiredTime) > 0.025) {
        isSeeking = true;
        try {
          if (canSeek && options.fastSeek) videoEl.fastSeek(desiredTime);
          else videoEl.currentTime = desiredTime;
        } catch (_) {
          isSeeking = false;
        }
      }
    }

    if (currentProgress !== targetProgress) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const onSeeked = () => { isSeeking = false; };
  videoEl.addEventListener('seeked', onSeeked, { passive: true });
  window.addEventListener('scroll', updateTarget, { passive: true });
  window.addEventListener('resize', updateTarget, { passive: true });
  updateTarget();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    videoEl.removeEventListener('seeked', onSeeked);
    window.removeEventListener('scroll', updateTarget);
    window.removeEventListener('resize', updateTarget);
  };
}
