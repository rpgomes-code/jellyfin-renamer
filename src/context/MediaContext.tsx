"use client";

import React, { createContext, useContext } from "react";
import type { MediaFile } from "../types/media";
import { useMediaFiles } from "../hooks/useMediaFiles";

type MediaContextValue = ReturnType<typeof useMediaFiles> & {
  mediaFiles: MediaFile[];
};

const MediaContext = createContext<MediaContextValue | null>(null);

/**
 * MediaProvider wraps the app (or a subtree) and exposes the mediaFiles state + actions.
 * Usage:
 *   <MediaProvider>
 *     <App />
 *   </MediaProvider>
 */
export function MediaProvider({
  children,
  initial = [] as MediaFile[],
}: {
  children: React.ReactNode;
  initial?: MediaFile[];
}) {
  const media = useMediaFiles(initial);
  return (
    <MediaContext.Provider value={media}>{children}</MediaContext.Provider>
  );
}

/** Hook to consume the media context. Throws an error if used outside a provider. */
export function useMediaContext() {
  const ctx = useContext(MediaContext);
  if (!ctx)
    throw new Error("useMediaContext must be used within a MediaProvider");
  return ctx;
}
