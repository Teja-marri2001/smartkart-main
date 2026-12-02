import { useEffect, useState } from "react";
import { cn } from "../../lib/utils";

// Neutral "image" placeholder, inlined so it can never fail to load itself.
const PLACEHOLDER =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#eef2ff"/>
      <g fill="none" stroke="#a5b4fc" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
        <rect x="110" y="120" width="180" height="160" rx="20"/>
        <circle cx="160" cy="170" r="16"/>
        <path d="M120 260l55-55 40 40 25-25 50 50"/>
      </g>
    </svg>`
  );

/**
 * Drop-in <img> replacement that never shows a broken image.
 * Falls back to a placeholder when `src` is empty or fails to load,
 * and fades the picture in once it has loaded.
 */
export default function SafeImage({ src, alt = "", className, loading = "lazy", ...props }) {
  const [current, setCurrent] = useState(src || PLACEHOLDER);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrent(src || PLACEHOLDER);
    setLoaded(false);
  }, [src]);

  return (
    <img
      {...props}
      src={current}
      alt={alt}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (current !== PLACEHOLDER) setCurrent(PLACEHOLDER);
      }}
      className={cn("bg-slate-100 transition-opacity duration-300 dark:bg-slate-800", loaded ? "opacity-100" : "opacity-0", className)}
    />
  );
}
