
import React, { useState } from 'react';

const API_URL = (
  import.meta.env.VITE_LUMENIX_CHAT_API_URL || ''
).trim().replace(/\/$/, '');

const ImageStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [ratio, setRatio] = useState('9:16');
  const [style, setStyle] = useState('Realistic');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');

  const generateImage = async () => {
    if (!prompt.trim()) {
      setError('Please enter an image description.');
      return;
    }

    if (!API_URL) {
      setError('Image API URL is not configured.');
      return;
    }

    setLoading(true);
    setError('');
    setImageUrl('');

    try {
      const response = await fetch(`${API_URL}/api/image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt,
          ratio,
          style
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Image generation failed.');
      }

      if (!data.imageData) {
        throw new Error('No image received from AI.');
      }

      setImageUrl(
        `data:${data.mimeType || 'image/png'};base64,${data.imageData}`
      );

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-3xl mx-auto p-4 text-white">
      <div className="rounded-2xl border border-purple-500/30 bg-slate-900 p-5">

        <h2 className="text-2xl font-bold mb-2">
          LUMENIX Image Studio
        </h2>

        <p className="text-gray-400 mb-5">
          Create beautiful AI images from your imagination.
        </p>

        <label className="block mb-2 font-medium">
          Describe your image
        </label>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to create..."
          rows={4}
          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3 outline-none focus:border-purple-500"
        />

        <label className="block mt-5 mb-2 font-medium">
          Image Size
        </label>

        <div className="grid grid-cols-3 gap-2">
          {['9:16', '16:9', '1:1'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setRatio(item)}
              className={`rounded-lg p-3 border ${
                ratio === item
                  ? 'bg-purple-600 border-purple-400'
                  : 'bg-slate-800 border-slate-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="block mt-5 mb-2 font-medium">
          Image Style
        </label>

        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="w-full rounded-lg bg-slate-800 border border-slate-700 p-3"
        >
          <option>Realistic</option>
          <option>Ultra Realistic 3D</option>
          <option>Cinematic</option>
          <option>Fantasy</option>
          <option>Digital Art</option>
        </select>

        <button
          type="button"
          onClick={generateImage}
          disabled={loading}
          className="w-full mt-6 rounded-xl bg-purple-600 hover:bg-purple-700 p-4 font-bold disabled:opacity-50"
        >
          {loading ? 'Generating Image...' : 'Generate Image'}
        </button>

        {error && (
          <p className="mt-4 text-amber-400">
            {error}
          </p>
        )}

        {imageUrl && (
          <div className="mt-6">
            <img
              src={imageUrl}
              alt="Generated AI artwork"
              className="w-full rounded-xl"
            />

            <a
              href={imageUrl}
              download="lumenix-image.png"
              className="block text-center mt-3 bg-slate-700 rounded-lg p-3"
            >
              Download Image
            </a>
          </div>
        )}

      </div>
    </section>
  );
};

export default ImageStudio;
