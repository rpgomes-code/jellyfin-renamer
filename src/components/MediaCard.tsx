"use client";

import React from "react";
import type { MediaFile } from "../types/media";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Film, Tv, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { generateFileName } from "../lib/generateFileName";

const ISO_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
];

const QUALITY_OPTIONS = [
  "480p",
  "720p",
  "1080p",
  "1440p",
  "2160p",
  "4K",
  "IMAX",
  "Custom",
];

export default function MediaCard({
  file,
  onUpdate,
  onRemove,
  previewMode,
}: {
  file: MediaFile;
  onUpdate: (id: number, f: keyof MediaFile, v: any) => void;
  onRemove: (id: number) => void;
  previewMode?: boolean;
}) {
  const { fileName, folderStructure } = generateFileName(file);

  return (
    <Collapsible
      defaultOpen={false}
      className="bg-white rounded-lg shadow-md p-4"
    >
      <CollapsibleTrigger className="flex justify-between items-center cursor-pointer">
        <div className="flex gap-2 items-center text-gray-900 font-semibold">
          {file.type === "movie" ? (
            <Film className="w-5 h-5" />
          ) : (
            <Tv className="w-5 h-5" />
          )}
          <span>{file.title || "Untitled"}</span>
          {file.year && <span className="text-gray-500">({file.year})</span>}
        </div>

        {previewMode && (
          <div className="text-sm text-gray-600 truncate max-w-[50%]">
            {folderStructure}
            <br />
            <span className="font-mono">{fileName}</span>
          </div>
        )}
      </CollapsibleTrigger>

      <CollapsibleContent className="mt-4 space-y-4">
        {/* Media Type */}
        <div className="flex gap-4 flex-wrap">
          <Label htmlFor={`type-${file.id}`}>Type</Label>
          <Select
            id={`type-${file.id}`}
            value={file.type}
            onValueChange={(v) => onUpdate(file.id, "type", v)}
            className="max-w-[150px]"
          >
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="movie">Movie</SelectItem>
              <SelectItem value="tv">TV Show</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="destructive"
            onClick={() => onRemove(file.id)}
            className="ml-auto"
            title="Remove this media file"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Title and Year */}
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[180px]">
            <Label htmlFor={`title-${file.id}`}>Title</Label>
            <Input
              id={`title-${file.id}`}
              value={file.title}
              onChange={(e) => onUpdate(file.id, "title", e.target.value)}
            />
          </div>
          <div className="w-[80px]">
            <Label htmlFor={`year-${file.id}`}>Year</Label>
            <Input
              id={`year-${file.id}`}
              value={file.year}
              onChange={(e) => onUpdate(file.id, "year", e.target.value)}
              maxLength={4}
              type="number"
            />
          </div>
        </div>

        {/* Season / Episode (only for TV) */}
        {file.type === "tv" && (
          <>
            <div className="flex gap-4 flex-wrap">
              <div className="w-[80px]">
                <Label htmlFor={`season-${file.id}`}>Season</Label>
                <Input
                  id={`season-${file.id}`}
                  type="number"
                  min={0}
                  value={String(file.season ?? "")}
                  onChange={(e) => onUpdate(file.id, "season", e.target.value)}
                />
              </div>
              <div className="w-[80px]">
                <Label htmlFor={`episode-${file.id}`}>Episode</Label>
                <Input
                  id={`episode-${file.id}`}
                  type="number"
                  min={0}
                  value={String(file.episode ?? "")}
                  onChange={(e) => onUpdate(file.id, "episode", e.target.value)}
                />
              </div>
              <div className="flex-1 min-w-[180px]">
                <Label htmlFor={`episodeTitle-${file.id}`}>Episode Title</Label>
                <Input
                  id={`episodeTitle-${file.id}`}
                  value={file.episodeTitle}
                  onChange={(e) =>
                    onUpdate(file.id, "episodeTitle", e.target.value)
                  }
                />
              </div>
            </div>
            <div className="flex gap-4 flex-wrap items-center">
              <Label htmlFor={`isSpecial-${file.id}`}>Special Episode</Label>
              <input
                type="checkbox"
                id={`isSpecial-${file.id}`}
                checked={!!file.isSpecial}
                onChange={(e) =>
                  onUpdate(file.id, "isSpecial", e.target.checked)
                }
              />
              <Input
                id={`specialType-${file.id}`}
                placeholder="Special Type"
                value={file.specialType}
                onChange={(e) =>
                  onUpdate(file.id, "specialType", e.target.value)
                }
                disabled={!file.isSpecial}
                className="max-w-[150px]"
              />
            </div>
          </>
        )}

        {/* Quality / Version / Part / 3D Format */}
        <div className="flex gap-4 flex-wrap items-center">
          <div className="max-w-[150px]">
            <Label htmlFor={`quality-${file.id}`}>Quality</Label>
            <Select
              id={`quality-${file.id}`}
              value={file.quality}
              onValueChange={(v) => onUpdate(file.id, "quality", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select quality" />
              </SelectTrigger>
              <SelectContent>
                {QUALITY_OPTIONS.map((q) => (
                  <SelectItem key={q} value={q}>
                    {q}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="max-w-[150px]">
            <Label htmlFor={`version-${file.id}`}>Version</Label>
            <Input
              id={`version-${file.id}`}
              value={file.version}
              onChange={(e) => onUpdate(file.id, "version", e.target.value)}
            />
          </div>
          <div className="max-w-[100px]">
            <Label htmlFor={`part-${file.id}`}>Part</Label>
            <Input
              id={`part-${file.id}`}
              type="number"
              min={1}
              value={String(file.part ?? "")}
              onChange={(e) => onUpdate(file.id, "part", e.target.value)}
            />
          </div>
          <div className="max-w-[150px]">
            <Label htmlFor={`format3d-${file.id}`}>3D Format</Label>
            <Input
              id={`format3d-${file.id}`}
              value={file.format3d}
              onChange={(e) => onUpdate(file.id, "format3d", e.target.value)}
              placeholder="e.g. SBS, TAB"
            />
          </div>
        </div>

        {/* IDs */}
        <div className="flex gap-4 flex-wrap">
          <InputWithLabel
            id={`imdbId-${file.id}`}
            label="IMDB ID"
            value={file.imdbId ?? ""}
            onChange={(val) => onUpdate(file.id, "imdbId", val)}
          />
          <InputWithLabel
            id={`tmdbId-${file.id}`}
            label="TMDB ID"
            value={file.tmdbId ?? ""}
            onChange={(val) => onUpdate(file.id, "tmdbId", val)}
          />
          {file.type === "tv" && (
            <InputWithLabel
              id={`tvdbId-${file.id}`}
              label="TVDB ID"
              value={file.tvdbId ?? ""}
              onChange={(val) => onUpdate(file.id, "tvdbId", val)}
            />
          )}
        </div>

        {/* Language */}
        <div className="max-w-[200px]">
          <Label htmlFor={`language-${file.id}`}>Language</Label>
          <Select
            id={`language-${file.id}`}
            value={file.language}
            onValueChange={(v) => onUpdate(file.id, "language", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              {ISO_LANGUAGES.map(({ code, name }) => (
                <SelectItem key={code} value={code}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function InputWithLabel({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="min-w-[120px]">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
