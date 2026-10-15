import { useEffect } from 'react';

/**
 * Custom hook to protect portfolio assets:
 * - Prohibits right-click context menu (inspect, save image/video as...)
 * - Prohibits dragging and saving images, videos, and media assets
 * - Blocks common developer inspection shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U, Ctrl+S)
 */
export function useAssetProtection() {
  useEffect(() => {
    // 1. Prohibit right-click context menu
    const handleContextMenu = (e) => {
      e.preventDefault();
      return false;
    };

    // 2. Prohibit dragging of images, videos, and media elements
    const handleDragStart = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'img' || tag === 'video' || tag === 'picture' || tag === 'canvas' || tag === 'svg') {
        e.preventDefault();
        return false;
      }
    };

    // 3. Prohibit inspect / source view / save shortcuts
    const handleKeyDown = (e) => {
      // F12 -> DevTools
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
      }

      const isCtrlOrMeta = e.ctrlKey || e.metaKey;

      if (isCtrlOrMeta) {
        // Ctrl/Cmd + Shift + I (Inspect)
        // Ctrl/Cmd + Shift + J (Console)
        // Ctrl/Cmd + Shift + C (Inspect element)
        if (e.shiftKey) {
          const key = e.key.toLowerCase();
          if (key === 'i' || key === 'j' || key === 'c') {
            e.preventDefault();
            return false;
          }
        }

        // Ctrl/Cmd + U (View Page Source)
        if (e.key === 'u' || e.key === 'U') {
          e.preventDefault();
          return false;
        }

        // Ctrl/Cmd + S (Save Page / Assets)
        if (e.key === 's' || e.key === 'S') {
          e.preventDefault();
          return false;
        }
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, { capture: true });
    document.addEventListener('dragstart', handleDragStart, { capture: true });
    window.addEventListener('keydown', handleKeyDown, { capture: true });

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, { capture: true });
      document.removeEventListener('dragstart', handleDragStart, { capture: true });
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, []);
}
