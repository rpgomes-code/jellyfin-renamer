"use client";
import React, { useState } from "react";
import MediaList from "../components/MediaList";
import { useMediaFiles } from "../hooks/useMediaFiles";
import { Plus, Eye, EyeOff, Upload, Download, RefreshCw } from "lucide-react";
import { Button } from "../components/ui/button";
import { MediaProvider } from "@/context/MediaContext";

export default function Page() {
  const {
    mediaFiles,
    add,
    bulkAdd,
    remove,
    update,
    exportScript,
    saveJSON,
    loadJSON,
  } = useMediaFiles([]);
  const [previewMode, setPreviewMode] = useState(true);

  const handleBulk = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) bulkAdd(files);
  };

  const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        loadJSON(ev.target?.result as string);
      } catch {
        alert("Invalid JSON");
      }
    };
    reader.readAsText(f);
  };

  return (
    <MediaProvider>
      <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
        <div className="flex flex-wrap justify-between mb-6 gap-2">
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={add}
              variant="default"
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Media File
            </Button>
            <label className="cursor-pointer bg-yellow-600 px-4 py-2 rounded-lg text-white flex items-center gap-2">
              Bulk Add Files
              <input
                type="file"
                multiple
                onChange={handleBulk}
                className="hidden"
              />
            </label>
            <Button
              onClick={() => setPreviewMode((v) => !v)}
              variant="default"
              className="flex items-center gap-2"
            >
              {previewMode ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
              {previewMode ? "Hide Preview" : "Show Preview"}
            </Button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <label className="cursor-pointer bg-orange-600 px-4 py-2 rounded-lg text-white flex items-center gap-2">
              <Upload className="w-4 h-4" /> Load Config
              <input
                type="file"
                accept=".json"
                onChange={handleLoad}
                className="hidden"
              />
            </label>
            <Button
              onClick={saveJSON}
              variant="default"
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Save Config
            </Button>
            <Button
              onClick={exportScript}
              variant="default"
              className="flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Export Script
            </Button>
          </div>
        </div>

        <MediaList
          mediaFiles={mediaFiles}
          onUpdate={update}
          onRemove={remove}
          previewMode={previewMode}
        />
      </main>
    </MediaProvider>
  );
}
