import {
  Camera,
  Check,
  Copy,
  Download,
  ExternalLink,
  Film,
  Info,
  Link2,
  Music,
  Scissors,
  Smartphone,
  Terminal,
  Upload,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

type OutputFormat = "mp4" | "webm" | "mkv" | "mp3" | "m4a" | "wav" | "gif";
type VideoQuality = "best" | "1080" | "720" | "480" | "360";
type AudioBitrate = "320" | "256" | "192" | "128";
type TargetPlatform = "termux" | "windows" | "unix";
type StudioTab = "youtube" | "local";

const FORMAT_OPTIONS: { id: OutputFormat; label: string; kind: "video" | "audio" | "gif" }[] = [
  { id: "mp4", label: "MP4 (H.264)", kind: "video" },
  { id: "webm", label: "WebM", kind: "video" },
  { id: "mkv", label: "MKV", kind: "video" },
  { id: "mp3", label: "MP3 Audio", kind: "audio" },
  { id: "m4a", label: "M4A Audio", kind: "audio" },
  { id: "wav", label: "WAV Lossless", kind: "audio" },
  { id: "gif", label: "Animated GIF", kind: "gif" },
];

const QUALITY_OPTIONS: { id: VideoQuality; label: string }[] = [
  { id: "best", label: "Best (4K/1080p)" },
  { id: "1080", label: "1080p Full HD" },
  { id: "720", label: "720p HD" },
  { id: "480", label: "480p SD" },
  { id: "360", label: "360p Compact" },
];

const AUDIO_BITRATES: AudioBitrate[] = ["320", "256", "192", "128"];

const SAMPLE_URL = "https://www.youtube.com/watch?v=aqz-KE-bpKQ";

function extractYouTubeId(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
  try {
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const u = new URL(normalized);
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0] ?? "";
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = u.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = u.pathname.split("/").filter(Boolean);
      const markerIdx = parts.findIndex((p) =>
        ["shorts", "embed", "live", "v"].includes(p.toLowerCase()),
      );
      if (markerIdx !== -1 && parts[markerIdx + 1]) {
        const candidate = parts[markerIdx + 1]!;
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function YouTubeFfmpegTool() {
  const [tab, setTab] = useState<StudioTab>("youtube");

  // YouTube tab state
  const [urlInput, setUrlInput] = useState("");
  const [format, setFormat] = useState<OutputFormat>("mp4");
  const [quality, setQuality] = useState<VideoQuality>("1080");
  const [audioBitrate, setAudioBitrate] = useState<AudioBitrate>("192");
  const [trimStart, setTrimStart] = useState("");
  const [trimEnd, setTrimEnd] = useState("");
  const [embedSubs, setEmbedSubs] = useState(false);
  const [embedThumb, setEmbedThumb] = useState(true);
  const [platform, setPlatform] = useState<TargetPlatform>("termux");
  const [thumbFallback, setThumbFallback] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Local video tab state
  const [localFile, setLocalFile] = useState<File | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [localMeta, setLocalMeta] = useState<{
    duration: number;
    width: number;
    height: number;
  } | null>(null);
  const [localFormat, setLocalFormat] = useState<OutputFormat>("mp4");
  const [localCrf, setLocalCrf] = useState(23);
  const [localTrimStart, setLocalTrimStart] = useState("");
  const [localTrimEnd, setLocalTrimEnd] = useState("");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const videoId = useMemo(() => extractYouTubeId(urlInput), [urlInput]);
  const cleanUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : urlInput.trim();
  const formatMeta = FORMAT_OPTIONS.find((f) => f.id === format) ?? FORMAT_OPTIONS[0]!;

  useEffect(() => {
    setThumbFallback(false);
  }, [videoId]);

  useEffect(() => {
    return () => {
      if (localUrl) URL.revokeObjectURL(localUrl);
    };
  }, [localUrl]);

  const ytCommand = useMemo(() => {
    const targetUrl = cleanUrl || SAMPLE_URL;
    const quoted = platform === "windows" ? `"${targetUrl}"` : `'${targetUrl}'`;
    const outDir =
      platform === "termux" ? ` -P ~/storage/downloads/ToolNami` : "";
    const parts: string[] = ["yt-dlp"];

    if (formatMeta.kind === "audio") {
      parts.push("-x", `--audio-format ${format}`);
      if (format !== "wav") parts.push(`--audio-quality ${audioBitrate}K`);
      if (embedThumb && (format === "mp3" || format === "m4a")) {
        parts.push("--embed-thumbnail --add-metadata");
      }
    } else if (format === "gif") {
      const startFlag = trimStart.trim() ? `-ss ${trimStart.trim()} ` : "";
      const endFlag = trimEnd.trim() ? `-to ${trimEnd.trim()} ` : "";
      const fileStem = videoId ? `toolnami_${videoId}` : "toolnami_clip";
      if (platform === "windows") {
        return `yt-dlp -f "best[height<=720]/best" -o "${fileStem}.mp4" ${quoted} && ffmpeg ${startFlag}${endFlag}-i "${fileStem}.mp4" -vf "fps=12,scale=480:-1:flags=lanczos" -loop 0 "${fileStem}.gif"`;
      }
      return `yt-dlp -f "best[height<=720]/best"${outDir} -o "${fileStem}.mp4" ${quoted} && ffmpeg ${startFlag}${endFlag}-i "${fileStem}.mp4" -vf "fps=12,scale=480:-1:flags=lanczos" -loop 0 "${fileStem}.gif"`;
    } else {
      if (quality === "best") {
        parts.push(
          format === "mp4"
            ? `-f "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/b"`
            : `-f "bv*+ba/b"`,
        );
      } else {
        parts.push(
          format === "mp4"
            ? `-f "bv*[height<=${quality}][ext=mp4]+ba[ext=m4a]/b[height<=${quality}][ext=mp4]/b[height<=${quality}]"`
            : `-f "bv*[height<=${quality}]+ba/b[height<=${quality}]"`,
        );
      }
      parts.push(`--merge-output-format ${format}`);
      if (embedSubs) parts.push("--write-subs --write-auto-subs --embed-subs --sub-langs en,mr,hi");
      if (embedThumb && (format === "mp4" || format === "mkv")) {
        parts.push("--embed-thumbnail --add-metadata");
      }
    }

    if (trimStart.trim() || trimEnd.trim()) {
      const s = trimStart.trim() || "00:00:00";
      const e = trimEnd.trim() || "inf";
      parts.push(`--download-sections "*${s}-${e}" --force-keyframes-at-cuts`);
    }

    if (outDir) parts.push(outDir.trim());
    parts.push(`-o "%(title).80s.%(ext)s"`);
    parts.push(quoted);

    return parts.join(" ");
  }, [audioBitrate, cleanUrl, embedSubs, embedThumb, format, formatMeta.kind, platform, quality, trimEnd, trimStart, videoId]);

  const setupCommand =
    platform === "termux"
      ? "pkg update && pkg install python ffmpeg -y && pip install -U yt-dlp && termux-setup-storage"
      : platform === "windows"
        ? "winget install yt-dlp.yt-dlp Gyan.FFmpeg"
        : "brew install yt-dlp ffmpeg   # or: sudo apt install ffmpeg && pip3 install -U yt-dlp";

  const localFfmpegCommand = useMemo(() => {
    const inputName = localFile ? `"${localFile.name}"` : `"input.mp4"`;
    const baseName = localFile
      ? localFile.name.replace(/\.[^.]+$/, "")
      : "output";
    const startFlag = localTrimStart.trim() ? `-ss ${localTrimStart.trim()} ` : "";
    const endFlag = localTrimEnd.trim() ? `-to ${localTrimEnd.trim()} ` : "";

    switch (localFormat) {
      case "mp3":
        return `ffmpeg ${startFlag}${endFlag}-i ${inputName} -vn -c:a libmp3lame -b:a 192k "${baseName}.mp3"`;
      case "m4a":
        return `ffmpeg ${startFlag}${endFlag}-i ${inputName} -vn -c:a aac -b:a 192k "${baseName}.m4a"`;
      case "wav":
        return `ffmpeg ${startFlag}${endFlag}-i ${inputName} -vn "${baseName}.wav"`;
      case "gif":
        return `ffmpeg ${startFlag}${endFlag}-i ${inputName} -vf "fps=12,scale=480:-1:flags=lanczos" -loop 0 "${baseName}.gif"`;
      case "webm":
        return `ffmpeg ${startFlag}${endFlag}-i ${inputName} -c:v libvpx-vp9 -crf ${Math.min(40, localCrf + 6)} -b:v 0 -c:a libopus "${baseName}.webm"`;
      case "mkv":
        return `ffmpeg ${startFlag}${endFlag}-i ${inputName} -c:v libx264 -crf ${localCrf} -preset medium -c:a aac -b:a 192k "${baseName}.mkv"`;
      case "mp4":
      default:
        return `ffmpeg ${startFlag}${endFlag}-i ${inputName} -c:v libx264 -crf ${localCrf} -preset medium -c:a aac -b:a 128k -movflags +faststart "${baseName}_converted.mp4"`;
    }
  }, [localCrf, localFile, localFormat, localTrimEnd, localTrimStart]);

  const copyText = async (text: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${label} copied!`);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      toast.error("Could not copy automatically — please select and copy manually.");
    }
  };

  const downloadScriptFile = (cmd: string, isWin: boolean, stem: string) => {
    const ext = isWin ? "bat" : "sh";
    const body = isWin
      ? `@echo off\r\necho Running ToolNami FFmpeg command...\r\n${cmd}\r\npause\r\n`
      : `#!/usr/bin/env bash\nset -e\necho "Running ToolNami FFmpeg command..."\n${cmd}\n`;
    const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${stem}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success(`Downloaded ${stem}.${ext}`);
  };

  const downloadThumbnail = async (variant: "maxresdefault" | "sddefault" | "hqdefault") => {
    if (!videoId) return;
    const imgUrl = `https://i.ytimg.com/vi/${videoId}/${variant}.jpg`;
    try {
      const res = await fetch(imgUrl);
      if (!res.ok) throw new Error("fetch failed");
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = `youtube-thumb-${videoId}-${variant}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objUrl), 1000);
      toast.success(`Thumbnail (${variant}) downloaded!`);
    } catch {
      window.open(imgUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleLocalFileChange = (file: File | null) => {
    if (localUrl) URL.revokeObjectURL(localUrl);
    if (!file) {
      setLocalFile(null);
      setLocalUrl(null);
      setLocalMeta(null);
      return;
    }
    setLocalFile(file);
    setLocalUrl(URL.createObjectURL(file));
    setLocalMeta(null);
  };

  const captureFrame = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      toast.error("Load and play a video first to capture a frame.");
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `frame-${Math.round(video.currentTime)}s.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast.success(`Captured frame at ${formatDuration(video.currentTime)}!`);
    } catch {
      toast.error("Could not capture frame from this video format.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Converter mode"
        className="ocean-glass inline-flex w-full gap-1 rounded-2xl border border-border p-1.5 sm:w-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "youtube"}
          onClick={() => setTab("youtube")}
          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all cursor-pointer sm:flex-initial whitespace-nowrap ${
            tab === "youtube"
              ? "bg-primary text-primary-foreground shadow-soft"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Link2 className="size-4" aria-hidden="true" />
          <span>YouTube Link → FFmpeg</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "local"}
          onClick={() => setTab("local")}
          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all cursor-pointer sm:flex-initial whitespace-nowrap ${
            tab === "local"
              ? "bg-primary text-primary-foreground shadow-soft"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Upload className="size-4" aria-hidden="true" />
          <span>Local Video Studio</span>
        </button>
      </div>

      {/* Honest Transparency Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-primary/25 bg-primary-soft/60 p-4 text-xs leading-relaxed text-foreground sm:text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <p>
          <strong>Privacy &amp; Terms Note:</strong> Browsers cannot download YouTube video streams
          directly because of CORS and YouTube Terms of Service. Paste any link below to preview &amp;
          download HD thumbnails, then run the generated <strong>yt-dlp + FFmpeg</strong> command on
          Android (<strong>Termux</strong>) or PC for videos you own or have permission to save.
        </p>
      </div>

      {tab === "youtube" ? (
        <div className="space-y-6">
          {/* URL Input */}
          <div className="card-ocean space-y-3 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="yt-ffmpeg-url" className="text-sm font-bold text-foreground">
                Paste YouTube Video / Shorts URL
              </label>
              <button
                type="button"
                onClick={() => setUrlInput(SAMPLE_URL)}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                Try sample link
              </button>
            </div>
            <div className="ocean-search-glass flex items-center gap-2 rounded-2xl px-3.5 py-2">
              <Link2 className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <input
                id="yt-ffmpeg-url"
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or youtu.be/..."
                className="min-h-[42px] w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground sm:text-base"
              />
            </div>

            {videoId ? (
              <div className="mt-4 grid gap-4 rounded-2xl border border-border/80 bg-background/60 p-3.5 sm:grid-cols-[240px_1fr] sm:items-center sm:p-4">
                <div className="overflow-hidden rounded-xl border border-border bg-muted/40">
                  <img
                    src={`https://i.ytimg.com/vi/${videoId}/${thumbFallback ? "hqdefault" : "maxresdefault"}.jpg`}
                    alt="YouTube video thumbnail preview"
                    onError={() => setThumbFallback(true)}
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      Video ID: {videoId}
                    </span>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      Ready to download HD thumbnail or generate your FFmpeg conversion script.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void downloadThumbnail("maxresdefault")}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-soft transition-transform active:scale-95 cursor-pointer"
                    >
                      <Download className="size-3.5" aria-hidden="true" />
                      <span>HD Thumbnail</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void downloadThumbnail("hqdefault")}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
                    >
                      <Download className="size-3.5" aria-hidden="true" />
                      <span>HQ Thumbnail</span>
                    </button>
                    <a
                      href={cleanUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <span>Open Video</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ) : urlInput.trim() ? (
              <p className="text-xs font-medium text-destructive">
                Please enter a valid YouTube video or Shorts URL (or 11-character video ID).
              </p>
            ) : null}
          </div>

          {/* Conversion Controls */}
          <div className="card-ocean space-y-5 p-4 sm:p-6">
            <div>
              <p className="mb-2.5 flex items-center gap-2 text-sm font-bold text-foreground">
                {formatMeta.kind === "audio" ? (
                  <Music className="size-4 text-primary" aria-hidden="true" />
                ) : (
                  <Film className="size-4 text-primary" aria-hidden="true" />
                )}
                <span>Output Format</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {FORMAT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`min-h-[40px] rounded-full border px-4 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                      format === opt.id
                        ? "border-primary bg-primary text-primary-foreground shadow-soft"
                        : "border-border bg-background/70 text-foreground hover:border-primary/45"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {formatMeta.kind === "video" ? (
              <div>
                <p className="mb-2.5 text-sm font-bold text-foreground">Resolution / Quality</p>
                <div className="flex flex-wrap gap-2">
                  {QUALITY_OPTIONS.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQuality(q.id)}
                      className={`min-h-[38px] rounded-full border px-3.5 text-xs font-semibold transition-all cursor-pointer ${
                        quality === q.id
                          ? "border-primary bg-primary-soft text-primary"
                          : "border-border bg-background/70 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : formatMeta.kind === "audio" && format !== "wav" ? (
              <div>
                <p className="mb-2.5 text-sm font-bold text-foreground">Audio Bitrate</p>
                <div className="flex flex-wrap gap-2">
                  {AUDIO_BITRATES.map((br) => (
                    <button
                      key={br}
                      type="button"
                      onClick={() => setAudioBitrate(br)}
                      className={`min-h-[38px] rounded-full border px-4 text-xs font-semibold transition-all cursor-pointer ${
                        audioBitrate === br
                          ? "border-primary bg-primary-soft text-primary"
                          : "border-border bg-background/70 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {br} kbps
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Trim Range */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="yt-trim-start"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-foreground"
                >
                  <Scissors className="size-3.5 text-primary" aria-hidden="true" />
                  <span>Trim Start (optional)</span>
                </label>
                <input
                  id="yt-trim-start"
                  value={trimStart}
                  onChange={(e) => setTrimStart(e.target.value)}
                  placeholder="00:00:15"
                  className="min-h-[42px] w-full rounded-xl border border-border bg-background/80 px-3 text-sm font-mono outline-none focus:border-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="yt-trim-end"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-foreground"
                >
                  <Scissors className="size-3.5 text-primary" aria-hidden="true" />
                  <span>Trim End (optional)</span>
                </label>
                <input
                  id="yt-trim-end"
                  value={trimEnd}
                  onChange={(e) => setTrimEnd(e.target.value)}
                  placeholder="00:01:30"
                  className="min-h-[42px] w-full rounded-xl border border-border bg-background/80 px-3 text-sm font-mono outline-none focus:border-primary"
                />
              </div>
            </div>

            {/* Extra Options */}
            <div className="flex flex-wrap gap-4 text-xs font-medium text-foreground sm:text-sm">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={embedThumb}
                  onChange={(e) => setEmbedThumb(e.target.checked)}
                  className="size-4 accent-primary"
                />
                <span>Embed cover thumbnail &amp; metadata</span>
              </label>
              {formatMeta.kind === "video" ? (
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={embedSubs}
                    onChange={(e) => setEmbedSubs(e.target.checked)}
                    className="size-4 accent-primary"
                  />
                  <span>Embed subtitles (EN / MR / HI)</span>
                </label>
              ) : null}
            </div>
          </div>

          {/* Generated Command Output */}
          <div className="card-ocean space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Terminal className="size-4 text-primary" aria-hidden="true" />
                <h3 className="text-sm font-bold text-foreground sm:text-base">
                  Ready-to-Run FFmpeg &amp; yt-dlp Command
                </h3>
              </div>
              <div className="inline-flex gap-1 rounded-xl border border-border bg-background/70 p-1">
                {(
                  [
                    { id: "termux", label: "Android (Termux)", Icon: Smartphone },
                    { id: "windows", label: "Windows", Icon: Terminal },
                    { id: "unix", label: "Mac / Linux", Icon: Terminal },
                  ] as const
                ).map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPlatform(id)}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer sm:text-xs ${
                      platform === id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <pre className="overflow-x-auto rounded-2xl border border-border bg-slate-950 p-4 font-mono text-xs leading-relaxed text-sky-100 sm:text-[13px]">
              <code>{ytCommand}</code>
            </pre>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => void copyText(ytCommand, "yt-cmd", "Command")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform active:scale-95 cursor-pointer"
              >
                {copiedKey === "yt-cmd" ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
                <span>{copiedKey === "yt-cmd" ? "Copied!" : "Copy Command"}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadScriptFile(
                    ytCommand,
                    platform === "windows",
                    `toolnami-ffmpeg-${videoId || "video"}`,
                  )
                }
                className="ocean-glass inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/45 hover:text-primary active:scale-95 cursor-pointer"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>Download .{platform === "windows" ? "bat" : "sh"} Script</span>
              </button>
            </div>

            {/* One-time setup helper */}
            <div className="rounded-2xl border border-border/75 bg-background/60 p-3.5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-foreground">
                  One-time install ({platform === "termux" ? "Termux on Android" : platform === "windows" ? "Windows PowerShell" : "macOS / Linux"})
                </p>
                <button
                  type="button"
                  onClick={() => void copyText(setupCommand, "setup", "Setup command")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  {copiedKey === "setup" ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  <span>{copiedKey === "setup" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <code className="block overflow-x-auto font-mono text-[11px] text-muted-foreground sm:text-xs">
                {setupCommand}
              </code>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Local Video Upload & In-Browser Frame Grabber */}
          <div className="card-ocean space-y-4 p-4 sm:p-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*,audio/*"
              onChange={(e) => handleLocalFileChange(e.target.files?.[0] ?? null)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/35 bg-primary-soft/35 px-4 py-8 text-center transition-colors hover:border-primary hover:bg-primary-soft/55 cursor-pointer"
            >
              <Upload className="size-8 text-primary" aria-hidden="true" />
              <span className="text-sm font-bold text-foreground sm:text-base">
                {localFile ? localFile.name : "Select Video or Audio File from Device"}
              </span>
              <span className="text-xs text-muted-foreground">
                {localFile
                  ? `${formatBytes(localFile.size)} · Tap to change file`
                  : "MP4, MKV, WebM, MOV, AVI, MP3 — processed 100% locally in your browser"}
              </span>
            </button>

            {localUrl ? (
              <div className="space-y-3">
                <video
                  ref={videoRef}
                  src={localUrl}
                  controls
                  playsInline
                  onLoadedMetadata={(e) => {
                    const v = e.currentTarget;
                    setLocalMeta({
                      duration: v.duration,
                      width: v.videoWidth,
                      height: v.videoHeight,
                    });
                  }}
                  className="max-h-[340px] w-full rounded-2xl border border-border bg-black object-contain"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>
                    {localMeta
                      ? `${localMeta.width}×${localMeta.height} · ${formatDuration(localMeta.duration)}`
                      : "Loading video metadata…"}
                  </span>
                  <button
                    type="button"
                    onClick={captureFrame}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-soft active:scale-95 cursor-pointer"
                  >
                    <Camera className="size-3.5" aria-hidden="true" />
                    <span>Capture &amp; Download Frame (PNG)</span>
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {/* Local FFmpeg Command Settings */}
          <div className="card-ocean space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap gap-2">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLocalFormat(opt.id)}
                  className={`min-h-[38px] rounded-full border px-3.5 text-xs font-semibold transition-all cursor-pointer ${
                    localFormat === opt.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background/70 text-foreground hover:border-primary/40"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {["mp4", "mkv", "webm"].includes(localFormat) ? (
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold text-foreground">
                  <span>Compression Quality (CRF)</span>
                  <span className="font-mono text-primary">
                    {localCrf} ({localCrf <= 20 ? "High" : localCrf <= 26 ? "Balanced" : "Small Size"})
                  </span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={34}
                  value={localCrf}
                  onChange={(e) => setLocalCrf(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={localTrimStart}
                onChange={(e) => setLocalTrimStart(e.target.value)}
                placeholder="Start time (e.g. 00:00:05)"
                className="min-h-[42px] w-full rounded-xl border border-border bg-background/80 px-3 text-sm font-mono outline-none focus:border-primary"
              />
              <input
                value={localTrimEnd}
                onChange={(e) => setLocalTrimEnd(e.target.value)}
                placeholder="End time (e.g. 00:00:45)"
                className="min-h-[42px] w-full rounded-xl border border-border bg-background/80 px-3 text-sm font-mono outline-none focus:border-primary"
              />
            </div>

            <pre className="overflow-x-auto rounded-2xl border border-border bg-slate-950 p-4 font-mono text-xs leading-relaxed text-sky-100 sm:text-[13px]">
              <code>{localFfmpegCommand}</code>
            </pre>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => void copyText(localFfmpegCommand, "local-cmd", "FFmpeg command")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft active:scale-95 cursor-pointer"
              >
                {copiedKey === "local-cmd" ? <Check className="size-4" /> : <Copy className="size-4" />}
                <span>{copiedKey === "local-cmd" ? "Copied!" : "Copy FFmpeg Command"}</span>
              </button>
              <button
                type="button"
                onClick={() => downloadScriptFile(localFfmpegCommand, false, "toolnami-local-ffmpeg")}
                className="ocean-glass inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground hover:border-primary/45 hover:text-primary active:scale-95 cursor-pointer"
              >
                <Download className="size-4" />
                <span>Download .sh Script</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
