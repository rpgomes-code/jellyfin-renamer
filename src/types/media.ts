export type Subtitle = {
  id: number;
  language: string;
  type: string;
  title?: string;
};

export type AudioTrack = {
  id: number;
  language: string;
  title?: string;
  type?: string;
};

export type MediaFile = {
  id: number;
  originalName: string;
  type: "movie" | "tv";
  title: string;
  year?: string;
  season?: string | number;
  episode?: string | number;
  episodeTitle?: string;
  quality?: string;
  part?: string | number;
  version?: string;
  format3d?: string;
  imdbId?: string;
  tmdbId?: string;
  tvdbId?: string;
  language?: string;
  subtitles?: Subtitle[];
  audioTracks?: AudioTrack[];
  isSpecial?: boolean;
  specialType?: string;
};
