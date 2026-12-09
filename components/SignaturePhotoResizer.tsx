'use client';

import React, { useState, useEffect } from 'react';

export default function SignaturePhotoResizer() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = useState<number>(140);
  const [height, setHeight] = useState<number>(60);
  const [maxKb, setMaxKb] = useState<number>(18);
  const [enhanceSig, setEnhanceSig] = useState<boolean>(true);
  const [activePreset, setActivePreset] = useState<string>('signature');

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [stats, setStats] = useState<{ origKb: string; finalKb: string; savedPct: number } | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const applyPreset = (id: string, w: number, h: number, kb: number, sig: boolean) => {
    setActivePreset(id);
    setWidth(w);
    setHeight(h);
    setMaxKb(kb);
    setEnhanceSig(sig);
  };

  const handleProcess = async () => {
    if (!file) return alert('Please select an image first.');

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    if (enhanceSig) {
      ctx.filter = 'grayscale(100%) contrast(165%) brightness(112%)';
    }
    ctx.drawImage(img, 0, 0, width, height);

    const maxBytes = maxKb * 1024;
    let minQ = 0.05;
    let maxQ = 0.98;
    let bestBlob: Blob | null = null;

    for (let i = 0; i < 8; i++) {
      const midQ = (minQ + maxQ) / 2;
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', midQ));
      if (blob && blob.size <= maxBytes) {
        bestBlob = blob;
        minQ = midQ;
      } else {
        maxQ = midQ;
      }
    }

    if (!bestBlob) {
      bestBlob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.05));
    }
    if (!bestBlob) return;

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const url = URL.createObjectURL(bestBlob);
    setPreviewUrl(url);

    setStats({
      origKb: (file.size / 1024).toFixed(1),
      finalKb: (bestBlob.size / 1024).toFixed(1),
      savedPct: Math.max(0, Math.round((1 - bestBlob.size / file.size) * 100)),
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="block w-full text-sm text-slate-600 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
      />

      {/* Presets */}
      <div className="flex flex-wrap gap-2 my-5">
        <button
          type="button"
          onClick={() => applyPreset('signature', 140, 60, 18, true)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
            activePreset === 'signature'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-slate-50 text-slate-700 border-slate-300'
          }`}
        >
          Signature (10–20KB)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('passport', 200, 230, 45, false)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
            activePreset === 'passport'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-slate-50 text-slate-700 border-slate-300'
          }`}
        >
          Passport Photo (20–50KB)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('square', 300, 300, 95, false)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
            activePreset === 'square'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-slate-50 text-slate-700 border-slate-300'
          }`}
        >
          Square ID (&lt;100KB)
        </button>
      </div>

      {/* Dimensions & Target KB */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <label className="text-xs font-medium text-slate-700">
          Width (px)
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-medium text-slate-700">
          Height (px)
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-medium text-slate-700">
          Max Size (KB)
          <input
            type="number"
            value={maxKb}
            onChange={(e) => setMaxKb(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-700 mb-5 cursor-pointer">
        <input
          type="checkbox"
          checked={enhanceSig}
          onChange={(e) => setEnhanceSig(e.target.checked)}
          className="rounded text-blue-600"
        />
        Enhance signature contrast (whitens paper background)
      </label>

      <button
        type="button"
        onClick={handleProcess}
        className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
      >
        Resize & Compress
      </button>

      {/* Output & Download */}
      {stats && previewUrl && (
        <div className="mt-6 pt-6 border-t border-slate-200 text-center">
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-lg text-sm mb-4">
            <strong>Ready!</strong> {stats.origKb} KB → <strong>{stats.finalKb} KB</strong> (Saved {stats.savedPct}% • {width}×{height} px)
          </div>

          <img
            src={previewUrl}
            alt="Resized result"
            className="mx-auto border border-dashed border-slate-300 rounded-lg mb-4"
          />

          <a
            href={previewUrl}
            download={enhanceSig ? `signature-${stats.finalKb}kb.jpg` : `photo-${stats.finalKb}kb.jpg`}
            className="inline-block px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition"
          >
            Download JPG
          </a>

          <p className="text-xs text-slate-500 mt-4">
            Saved you time? Support free tools on PDF&amp;PhotoForge via UPI / GPay.
          </p>
        </div>
      )}
    </div>
  );
}
