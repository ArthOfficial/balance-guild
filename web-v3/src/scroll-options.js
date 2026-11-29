export function createScrollOptions(reduced) {
  return {
    autoRaf: false,
    lerp: 0.085,
    smoothWheel: !reduced,
    // MotionSettings already resolves the OS default and the visitor's choice.
    // A second OS check here silently disabled an explicit Full motion choice.
    respectReducedMotion: false,
    syncTouch: false,
    anchors: { duration: 1.15, immediate: reduced },
    stopInertiaOnNavigate: true,
  };
}
