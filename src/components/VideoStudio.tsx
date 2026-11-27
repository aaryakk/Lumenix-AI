
import React, { useEffect, useState } from 'react';
import {
  Film,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Download,
} from 'lucide-react';

import {
  checkGpuStatus,
  generateSingleShot,
  type GpuStatus,
} from '../adapters/videoAdapter';

interface Props {
  proxyUrl: string;
}

export default function VideoStudio({ proxyUrl }: Props) {
  const [worker, setWorker] = useState<GpuStatus>({
    online: false,
    error: 'Checking connection...',
  });

  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] =
    useState<'9:16' | '16:9' | '1:1'>('9:16');

  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  const refreshStatus = async () => {
    const result = await checkGpuStatus(proxyUrl);
    setWorker(result);
  };

  useEffect(() => {
    refreshStatus();
  }, [proxyUrl]);

  const generateVideo = async () => {
    setError('');
    setVideoUrl('');
    setProgress('');

    if (!prompt.trim()) {
      setError('Please enter a video prompt.');
      return;
    }

    if (!worker.online) {
      setError('Lumenix Worker is offline. Please check your Worker connection.');
      return;
    }

    setBusy(true);

    const result = await generateSingleShot(
      proxyUrl,
      {
        mode: 'text-to-video',
        prompt: prompt.trim(),
        aspectRatio,
        frames: 73,
      },
      setProgress
    );

    setBusy(false);
    setProgress('');

    if (!result.success || !result.videoUrl) {
      setError(result.error || 'Video generation failed.');
      return;
    }

    setVideoUrl(result.videoUrl);
  };

  return (
    <div className="space-y-5 rounded-2xl bg-slate-950 p-4 text-white">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-2xl font-bold">
          <Film /> Lumenix Video Studio
        </h2>

        <button
          onClick={refreshStatus}
          disabled={busy}
          className="rounded-lg bg-slate-800 p-2 disabled:opacity-50"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="rounded-xl bg-slate-900 p-3">
        <div className="flex items-center gap-2">
          {worker.online ? (
            <CheckCircle2 className="text-green-400" />
          ) : (
            <AlertCircle className="text-red-400" />
          )}

          <span>
            {worker.online ? 'Lumenix Worker Connected' : 'Worker Offline'}
          </span>
        </div>

        {worker.error && (
          <p className="mt-1 text-sm text-slate-400">
            {worker.error}
          </p>
        )}

        <p className="mt-2 text-xs text-slate-400">
          Video model: Agnes Video 2.5 Flash
        </p>
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Video Prompt
        </label>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the video you want to create..."
          rows={5}
          disabled={busy}
          className="w-full rounded-lg bg-slate-800 p-3 text-white"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Aspect Ratio
        </label>

        <select
          value={aspectRatio}
          onChange={(e) =>
            setAspectRatio(e.target.value as '9:16' | '16:9' | '1:1')
          }
          disabled={busy}
          className="w-full rounded-lg bg-slate-800 p-3"
        >
          <option value="9:16">9:16 - Shorts / Reels</option>
          <option value="16:9">16:9 - YouTube</option>
          <option value="1:1">1:1 - Square</option>
        </select>
      </div>

      <div className="rounded-lg bg-slate-900 p-3 text-sm text-slate-300">
        Duration: 5 seconds
        <br />
        Resolution: 720P
        <br />
        Mode: Text to Video
      </div>

      {error && (
        <div className="rounded-lg bg-red-950 p-3 text-red-300">
          <AlertCircle className="mr-2 inline" size={18} />
          {error}
        </div>
      )}

      {progress && (
        <p className="rounded-lg bg-indigo-950 p-3 text-sm text-indigo-200">
          {progress}
        </p>
      )}

      <button
        onClick={generateVideo}
        disabled={busy || !worker.online}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 p-4 font-bold disabled:opacity-50"
      >
        {busy ? (
          <RefreshCw className="animate-spin" />
        ) : (
          <Sparkles />
        )}

        {busy ? 'Generating Video...' : 'Generate Video'}
      </button>

      {videoUrl && (
        <div className="space-y-3 rounded-xl bg-slate-900 p-4">
          <h3 className="font-bold text-green-400">
            Video Generated Successfully!
          </h3>

          <video
            src={videoUrl}
            controls
            playsInline
            className="w-full rounded-lg"
          />

          <a
            href={videoUrl}
            target="_blank"
            rel="noreferrer"
            download="lumenix-video.mp4"
            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 p-3 font-semibold"
          >
            <Download size={18} />
            Download Video
          </a>
        </div>
      )}
    </div>
  );
}
