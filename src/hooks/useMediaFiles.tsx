"use client";
import { useCallback, useState } from "react";
import type { MediaFile } from "../types/media";
import { generateFileName } from "../lib/generateFileName";

export const defaultFile = (): MediaFile => ({
  id: Date.now() + Math.floor(Math.random() * 1000),
  originalName: "",
  type: "movie",
  title: "",
  year: "",
  season: "",
  episode: "",
  episodeTitle: "",
  quality: "",
  part: "",
  version: "",
  format3d: "",
  imdbId: "",
  tmdbId: "",
  tvdbId: "",
  language: "",
  subtitles: [],
  audioTracks: [],
  isSpecial: false,
  specialType: "",
});

export function useMediaFiles(initial: MediaFile[] = []) {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>(initial);

  const add = useCallback(
    () => setMediaFiles((s) => [...s, defaultFile()]),
    []
  );

  const bulkAdd = useCallback((files: FileList | File[]) => {
    const arr = Array.from(files as FileList | File[]).map((f) => ({
      ...defaultFile(),
      originalName: f.name,
    }));
    setMediaFiles((s) => [...s, ...arr]);
  }, []);

  const remove = useCallback(
    (id: number) => setMediaFiles((s) => s.filter((f) => f.id !== id)),
    []
  );

  const update = useCallback(
    (id: number, field: keyof MediaFile, value: any) => {
      setMediaFiles((s) =>
        s.map((f) => (f.id === id ? { ...f, [field]: value } : f))
      );
    },
    []
  );

  const exportScript = useCallback(() => {
    let script = "#!/bin/bash\n\n# Jellyfin Media Renamer Script\n\n";
    mediaFiles.forEach((file, idx) => {
      if (!file.originalName || !file.title) return;
      const { fileName, folderStructure } = generateFileName(file);
      const esc = (p: string) => `"${p.replace(/(["\\'\s\\$`\\])/g, "\\$1")}"`;
      script += `# File ${idx + 1}: ${file.originalName}\n`;
      script += `mkdir -p ${esc(folderStructure)}\n`;
      script += `mv --no-clobber -- ${esc(file.originalName)} ${esc(folderStructure + fileName)}\n\n`;
    });

    const blob = new Blob([script], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jellyfin_rename_script.sh";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [mediaFiles]);

  const saveJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(mediaFiles, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jellyfin_media_config.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [mediaFiles]);

  const loadJSON = useCallback((text: string) => {
    try {
      const parsed = JSON.parse(text) as MediaFile[];
      setMediaFiles(parsed);
    } catch (e) {
      throw new Error("Invalid JSON");
    }
  }, []);

  return {
    mediaFiles,
    add,
    bulkAdd,
    remove,
    update,
    exportScript,
    saveJSON,
    loadJSON,
    setMediaFiles,
  };
}
