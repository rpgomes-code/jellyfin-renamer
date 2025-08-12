"use client";
import React from "react";
import type { MediaFile } from "../types/media";
import MediaCard from "./MediaCard";
import { generateFileName } from "../lib/generateFileName";

export default function MediaList({
  mediaFiles,
  onUpdate,
  onRemove,
  previewMode,
}: {
  mediaFiles: MediaFile[];
  onUpdate: (id: number, k: keyof MediaFile, v: any) => void;
  onRemove: (id: number) => void;
  previewMode: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      {mediaFiles.length === 0 && (
        <p className="text-center text-white">No media files added yet.</p>
      )}

      {mediaFiles.map((file) => {
        const { fileName, folderStructure } = generateFileName(file);
        return (
          <div key={file.id}>
            <MediaCard
              file={file}
              onUpdate={onUpdate}
              onRemove={onRemove}
              previewMode={previewMode}
            />
          </div>
        );
      })}
    </div>
  );
}
