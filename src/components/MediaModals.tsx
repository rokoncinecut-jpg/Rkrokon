import { useEffect, useState } from 'react';
import { ExternalLink, FileText, Pause, Play, X } from 'lucide-react';
import { GalleryData, ScriptData, VideoData } from '../services/cmsService';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ScriptReaderModal({
  script,
  onClose,
}: {
  script: ScriptData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!script) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [script, onClose]);

  if (!script) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={script.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/70 backdrop-blur-sm p-4"
    >
      <div className="modal-pop max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] bg-[#F7FAF9] px-6 py-4">
          <div>
            <span className="font-bangla inline-flex items-center gap-1.5 rounded-md bg-[#E6F4EF] px-2.5 py-1 text-xs font-semibold text-[#0D7A5F]">
              <FileText className="h-3.5 w-3.5" />
              {script.tag}
            </span>
            <h3 className="font-bangla mt-2 text-xl font-bold text-[#0B192C]">
              {script.title}
            </h3>
            <p className="text-xs text-[#4B5563] mt-0.5">
              {script.client} · Duration {script.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close script reader"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#0B192C] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5 font-bangla">
          <p className="text-sm text-[#4B5563] leading-relaxed">{script.excerpt}</p>
          <div className="space-y-4">
            {script.scenes.map((scene) => (
              <div
                key={scene.label}
                className="rounded-xl border border-[#D1FAE5] bg-[#F7FCFA] p-4 space-y-2"
              >
                <p className="text-xs font-bold text-[#0D7A5F]">{scene.label}</p>
                <p className="text-sm text-[#374151]">
                  <span className="font-semibold text-[#0B192C]">ভিজ্যুয়াল:</span>{' '}
                  {scene.visual}
                </p>
                <p className="text-sm text-[#0B192C]">
                  <span className="font-semibold text-[#0D7A5F]">ভয়েসওভার:</span>{' '}
                  &ldquo;{scene.voiceover}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function VideoPlayerModal({
  video,
  onClose,
}: {
  video: VideoData | null;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    setElapsed(0);
    setPlaying(true);
  }, [video?.id]);

  useEffect(() => {
    if (!video || !playing) return;
    const t = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= video.durationSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [video, playing]);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/80 backdrop-blur-sm p-4"
    >
      <div className="modal-pop w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] px-5 py-3.5">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#0D7A5F]">{video.category}</p>
            <h3 className="truncate text-lg font-bold text-[#0B192C]">{video.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#0B192C] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full bg-[#06291F] overflow-hidden">
          {video.image ? (
            <img
              src={video.image}
              alt={video.imageAlt ?? video.title}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-1000 ${
                playing ? 'scale-[1.03]' : 'scale-100'
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#063829] text-white">
              <p className="text-xs font-bold tracking-widest text-[#34D399]">
                {video.badgeText || video.category}
              </p>
              <p className="mt-2 text-2xl font-bold">{video.title}</p>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex flex-col justify-end p-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause' : 'Play'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D7A5F] text-white hover:bg-[#0B664F] cursor-pointer"
              >
                {playing ? (
                  <Pause className="h-4 w-4 fill-white" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px] fill-white" />
                )}
              </button>
              <span className="text-xs font-mono text-white tabular-nums shrink-0">
                {formatTime(elapsed)} / {formatTime(video.durationSec)}
              </span>
              <input
                type="range"
                min={0}
                max={video.durationSec}
                value={elapsed}
                onChange={(e) => setElapsed(Number(e.target.value))}
                className="emerald-scrubber flex-1"
                aria-label="Seek video preview"
              />
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm text-[#374151] leading-relaxed">{video.description}</p>
            <p className="text-xs font-semibold text-[#0D7A5F]">
              My role: <span className="font-normal text-[#4B5563]">{video.role}</span>
            </p>
          </div>
          {video.videoUrl && (
            <a
              href={video.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0D7A5F] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B664F]"
            >
              Open Full Video
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function GalleryLightboxModal({
  item,
  onClose,
}: {
  item: GalleryData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/85 backdrop-blur-sm p-4"
    >
      <div className="modal-pop max-h-[92vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] px-5 py-3.5">
          <div>
            <p className="text-xs font-semibold text-[#0D7A5F]">
              {item.type === 'video' ? 'BTS Video Clip' : 'Cinematography Still'} · {item.location}
            </p>
            <h3 className="text-base font-bold text-[#0B192C]">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery view"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#0B192C] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto bg-[#0B192C]">
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            className="max-h-[65vh] w-full object-contain mx-auto"
          />
        </div>
        <div className="p-4 sm:px-5 text-sm text-[#374151]">{item.note}</div>
      </div>
    </div>
  );
}
