import type { MediaFile } from "../types/media";

export function generateFileName(file: MediaFile) {
  let fileName = "";
  let folderStructure = "";

  if (file.type === "movie") {
    let movieName = file.title || "Untitled";
    if (file.year) movieName += ` (${file.year})`;

    const ids: string[] = [];
    if (file.imdbId) ids.push(`imdbid-${file.imdbId}`);
    if (file.tmdbId) ids.push(`tmdbid-${file.tmdbId}`);
    if (ids.length) movieName += " [" + ids.join("] [") + "]";

    folderStructure = `Movies/${movieName}/`;

    fileName = `${file.title || "Untitled"}${file.year ? ` (${file.year})` : ""}`;
    if (file.quality) fileName += ` - ${file.quality}`;
    else if (file.version) fileName += ` - ${file.version}`;
    if (file.part) fileName += `-cd${file.part}`;
    if (file.format3d) fileName += `.3D.${file.format3d.toUpperCase()}`;
    fileName += ".mkv";
  } else {
    const seriesName = `${file.title || "Untitled"}${file.year ? ` (${file.year})` : ""}`;
    const ids: string[] = [];
    if (file.imdbId) ids.push(`imdbid-${file.imdbId}`);
    if (file.tmdbId) ids.push(`tmdbid-${file.tmdbId}`);
    if (file.tvdbId) ids.push(`tvdbid-${file.tvdbId}`);
    let seriesWithIds = seriesName;
    if (ids.length) seriesWithIds = seriesName + " [" + ids.join("] [") + "]";

    const seasonNum = file.isSpecial
      ? "00"
      : String(file.season ?? 1).padStart(2, "0");
    folderStructure = `Shows/${seriesWithIds}/Season ${seasonNum}/`;

    const episodeNum = String(file.episode ?? 1).padStart(2, "0");
    fileName = `${file.title || "Untitled"} S${seasonNum}E${episodeNum}`;
    if (file.episodeTitle) fileName += ` ${file.episodeTitle}`;
    if (file.part) fileName += ` Part ${file.part}`;
    if (file.format3d) fileName += `.3D.${file.format3d.toUpperCase()}`;
    fileName += ".mkv";
  }

  return { fileName, folderStructure };
}
