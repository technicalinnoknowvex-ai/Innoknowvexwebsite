let lockCount = 0;
let originalOverflow = "";

/**
 * Acquires a reference-counted body scroll lock and returns an idempotent
 * release function so overlapping animations or modals never strand
 * `document.body.style.overflow = "hidden"`.
 */
export function lockBodyScroll() {
  if (typeof document === "undefined") {
    return () => {};
  }

  if (lockCount === 0) {
    const currentOverflow = document.body.style.overflow;
    originalOverflow = currentOverflow === "hidden" ? "" : currentOverflow;
    document.body.style.overflow = "hidden";
  }

  lockCount += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);

    if (lockCount === 0 && typeof document !== "undefined") {
      document.body.style.overflow = originalOverflow;
      originalOverflow = "";
    }
  };
}

export function isBodyScrollLocked() {
  return lockCount > 0;
}
