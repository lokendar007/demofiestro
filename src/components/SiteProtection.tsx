"use client";

import { useEffect } from "react";

/**
 * SiteProtection Component
 * Protects site content from:
 * 1. Image downloads & dragging
 * 2. Right-click context menu (Inspect Element, Save Image, View Source)
 * 3. Inspect shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C)
 * 4. Source viewing & saving shortcuts (Ctrl+U, Ctrl+S, Ctrl+P)
 * 5. Content copying & cutting shortcuts (Ctrl+C, Ctrl+X, Ctrl+A outside form inputs)
 */
export default function SiteProtection() {
  useEffect(() => {
    // Helper to check if event originates from an editable form input
    const isInputElement = (target: EventTarget | null): boolean => {
      if (!target || !(target instanceof HTMLElement)) return false;
      const tag = target.tagName.toLowerCase();
      return (
        tag === "input" ||
        tag === "textarea" ||
        target.isContentEditable ||
        target.getAttribute("contenteditable") === "true"
      );
    };

    // 1. Disable Right-Click Context Menu across the entire site
    const handleContextMenu = (e: MouseEvent) => {
      // Still allow right-click inside form inputs if user wants to paste
      if (isInputElement(e.target)) return;
      e.preventDefault();
      return false;
    };

    // 2. Disable Keyboard Shortcuts (Inspect, Copy, Cut, Source, Save, Print)
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInput = isInputElement(e.target);
      const isCmdOrCtrl = e.ctrlKey || e.metaKey;

      // F12 -> Developer Tools
      if (e.key === "F12" || e.keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+I (DevTools) / Ctrl+Shift+J (Console) / Ctrl+Shift+C (Element Inspector)
      if (isCmdOrCtrl && e.shiftKey) {
        const key = e.key.toLowerCase();
        if (key === "i" || key === "j" || key === "c") {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      }

      // Ctrl+U (View Page Source)
      if (isCmdOrCtrl && e.key.toLowerCase() === "u") {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+S (Save Page)
      if (isCmdOrCtrl && e.key.toLowerCase() === "s") {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+P (Print Page)
      if (isCmdOrCtrl && e.key.toLowerCase() === "p") {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Outside form inputs: block Copy (Ctrl+C), Cut (Ctrl+X), Select All (Ctrl+A)
      if (!isInput && isCmdOrCtrl) {
        const key = e.key.toLowerCase();
        if (key === "c" || key === "x" || key === "a") {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      }
    };

    // 3. Disable Copy & Cut Events outside form inputs
    const handleCopy = (e: ClipboardEvent) => {
      if (!isInputElement(e.target)) {
        e.preventDefault();
      }
    };

    const handleCut = (e: ClipboardEvent) => {
      if (!isInputElement(e.target)) {
        e.preventDefault();
      }
    };

    // 4. Disable Image Dragging
    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLElement) {
        if (e.target.tagName.toLowerCase() === "img" || e.target.closest("img")) {
          e.preventDefault();
          return false;
        }
      }
      e.preventDefault();
      return false;
    };

    // Attach global listeners
    document.addEventListener("contextmenu", handleContextMenu, { capture: true });
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    document.addEventListener("copy", handleCopy, { capture: true });
    document.addEventListener("cut", handleCut, { capture: true });
    document.addEventListener("dragstart", handleDragStart, { capture: true });

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu, { capture: true });
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
      document.removeEventListener("copy", handleCopy, { capture: true });
      document.removeEventListener("cut", handleCut, { capture: true });
      document.removeEventListener("dragstart", handleDragStart, { capture: true });
    };
  }, []);

  return null;
}
