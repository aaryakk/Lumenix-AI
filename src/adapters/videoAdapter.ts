
export interface GpuStatus {
  online: boolean;
  model?: string;
  gpu?: string;
  vramFreeGb?: number;
  activeJobs?: number;
  error?: string;
}

export interface ShotJobInput {
  mode: 'text-to-video' | 'image-to-video';
  prompt: string;
  aspectRatio: '9:16' | '16:9' | '1:1';
  frames: 49 | 73 | 97;
  image?: string;
}

export interface StitchInput {
  shotIds: string[];
  transition: 'fade' | 'wipeleft' | 'slideup' | 'circleopen';
  subtitles: string[];
  voiceoverText?: string;
  voiceoverAudioBase64?: string;
  musicAudioBase64?: string;
  aspectRatio: '9:16' | '16:9' | '1:1';
}

function cleanBase(proxyUrl: string) {
  return (
    import.meta.env.VITE_LUMENIX_AGNES_PROXY_URL ||
    proxyUrl ||
    import.meta.env.VITE_LUMENIX_CHAT_API_URL ||
    ''
  )
    .trim()
    .replace(/\/$/, '');
}

export async function checkGpuStatus(proxyUrl: string): Promise<GpuStatus> {
  const base = cleanBase(proxyUrl);
  if (!base) {
    return { online: false, error: 'Worker URL is not configured.' }; 
  }

  try {
    const res = await fetch(`${base}/health`);
    const data = await res.json();
    return {online: res.ok && ['Worker Online', 'Online'].includes(data.status),
      model: 'Agnes Video 2.5 Flash',
      error: res.ok ? undefined : `HTTP ${res.status}`,
    };
  } catch {
    return { online: false, error: 'Could not reach Lumenix Worker.' };
  }
}

export async function generateSingleShot(
  proxyUrl: string,
  input: ShotJobInput,
  onProgress: (msg: string) => void
): Promise<{
  success: boolean;
  jobId?: string;
  videoUrl?: string;
  lastFrame?: string;
  error?: string;
}> {
  const base = cleanBase(proxyUrl);
  if (!base) return { success: false, error: 'Worker URL is missing.' };

  if (input.mode !== 'text-to-video') {
    return {
      success: false,
      error: 'Agnes integration currently supports text-to-video only.',
    };
  }

  try {
    onProgress('Submitting video to Agnes...');

    const startRes = await fetch(`${base}/agnes/video/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: input.prompt,
        aspectRatio: input.aspectRatio,
        seconds: 5,
      }),
    });

    const startData = await startRes.json();
    const jobId = startData.video_id || startData.id || startData.task_id;

    if (!startRes.ok || !jobId) {
  return {
    success: false,
    error: `Agnes API Error (HTTP ${startRes.status}): ${
      startData.details
        ? JSON.stringify(startData.details)
        : JSON.stringify(startData)
    }`,
  };
    }

    for (let i = 0; i < 100; i++) {
      await new Promise(resolve => setTimeout(resolve, 5000));

      const pollRes = await fetch(
        `${base}/agnes/video/job?id=${encodeURIComponent(jobId)}`
      );
      const pollData = await pollRes.json();

      if (!pollRes.ok) {
        return {
          success: false,
          error: pollData.error || 'Agnes status check failed.',
        };
      }

      if (pollData.status === 'failed') {
        return {
          success: false,
          error: pollData.error || pollData.message || 'Agnes rendering failed.',
        };
      }

      if (pollData.status === 'completed' && pollData.url) {
        return {
          success: true,
          jobId,
          videoUrl: pollData.url,
        };
      }

      onProgress(
        pollData.progress ||
        `Agnes is generating your video (${(i + 1) * 5}s)...`
      );
    }

    return {
      success: false,
      error: 'Video generation timed out. Check Agnes task status and try again.',
    };
  } catch (error) {
    return {
      success: false,
      error: String(error instanceof Error ? error.message : error),
    };
  }
}

export async function stitchFinalMp4(
  _proxyUrl: string,
  _input: StitchInput
): Promise<{ success: boolean; videoUrl?: string; error?: string }> {
  return {
    success: false,
    error: 'Multi-shot stitching is not available in the Agnes integration yet.',
  };
}
