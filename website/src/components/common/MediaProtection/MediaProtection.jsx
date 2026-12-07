"use client";

import { useEffect } from "react";

const EDITABLE_SELECTOR = "input, textarea, select, [contenteditable='true']";
const MEDIA_SELECTOR = "img, video, picture, source, canvas";

function applyMediaAttributes(root = document) {
  if (!root || typeof root.querySelectorAll !== "function") {
    return;
  }

  root.querySelectorAll("img").forEach((img) => {
    img.draggable = false;
  });

  root.querySelectorAll("video").forEach((video) => {
    video.draggable = false;
    video.disablePictureInPicture = true;
    video.setAttribute("controlsList", "nodownload noplaybackrate");
  });
}

/**
 * Global client-side media protection across the app: blocks right-click save/inspect,
 * drag-to-save on images and videos, PiP/download controls, and save/inspect shortcuts.
 */
export default function MediaProtection() {
  useEffect(() => {
    applyMediaAttributes(document);

    const handleContextMenu = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(EDITABLE_SELECTOR)) {
        return;
      }
      event.preventDefault();
    };

    const handleDragStart = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(MEDIA_SELECTOR)) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event) => {
      const key = typeof event.key === "string" ? event.key.toLowerCase() : "";
      const hasPrimaryModifier = event.ctrlKey || event.metaKey;

      const isBlockedShortcut =
        event.key === "F12" ||
        (hasPrimaryModifier && event.shiftKey && ["i", "j", "c"].includes(key)) ||
        (event.metaKey && event.altKey && ["i", "j", "c", "u"].includes(key)) ||
        (hasPrimaryModifier && ["u", "s"].includes(key));

      if (isBlockedShortcut) {
        event.preventDefault();
      }
    };

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) {
            return;
          }
          if (node.matches("img")) {
            node.draggable = false;
          } else if (node.matches("video")) {
            node.draggable = false;
            node.disablePictureInPicture = true;
            node.setAttribute("controlsList", "nodownload noplaybackrate");
          }
          applyMediaAttributes(node);
        });
      }
    });

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", handleDragStart);
    document.addEventListener("keydown", handleKeyDown);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("keydown", handleKeyDown);
      observer.disconnect();
    };
  }, []);

  return null;
}
