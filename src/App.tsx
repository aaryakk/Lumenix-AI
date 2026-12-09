
import React from 'react';
import ChatInterface from './components/ChatInterface';
import VideoStudio from './components/VideoStudio';
import ImageStudio from './components/ImageStudio';
import './App.css';

const VIDEO_BACKEND_URL = (
  import.meta.env.VITE_LUMENIX_PROXY_URL || ''
).trim().replace(/\/$/, '');

const tools = [
  { icon: '✦', name: 'AI Chat', description: 'Your intelligent AI assistant', status: 'Available' },
  { icon: '🎨', name: 'AI Image Studio', description: 'Create images from your imagination', status: 'Available' },
  { icon: '🎬', name: 'AI Video Studio', description: 'Explore AI-powered video creation', status: 'In Development' },
  { icon: '🎙️', name: 'AI Voice', description: 'Voice generation and creative audio', status: 'Planned' },
  { icon: '✍️', name: 'AI Writing', description: 'Writing and storytelling tools', status: 'Planned' },
  { icon: '⌘', name: 'AI Coding', description: 'Build and explore with AI', status: 'Planned' },
];

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <a className="brand" href="#home">LUMENIX<span> AI</span></a>
        <nav>
          <a href="#tools">AI Tools</a>
          <a href="#about">About</a>
          <a href="#roadmap">Roadmap</a>
        </nav>
        <a className="header-button" href="#tools">Explore Tools ↗</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow">✦ ONE PLATFORM · MANY POSSIBILITIES</div>
          <h1>Your Ideas.<br /><span>Powered by AI.</span></h1>
          <p>
            LUMENIX AI is an independent AI platform bringing creative and
            intelligent tools together in one simple, accessible workspace.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#tools">Explore AI Tools ↗</a>
            <a className="secondary-button" href="#about">Discover LUMENIX</a>
          </div>
          <div className="hero-note">Built independently · Designed for everyone</div>
        </div>
        <div className="hero-orb">L<span>✦</span></div>
      </section>

      <section className="tools-section" id="tools">
        <div className="section-heading">
          <span className="eyebrow">THE LUMENIX ECOSYSTEM</span>
          <h2>Explore AI Tools</h2>
          <p>A growing collection of AI-powered creative experiences.</p>
        </div>
        <div className="tools-grid">
          {tools.map((tool) => (
            <article className="tool-card" key={tool.name}>
              <div className="tool-icon">{tool.icon}</div>
              <h3>{tool.name}</h3>
              <p>{tool.description}</p>
              <span className={`status ${tool.status === 'Available' ? 'active' : ''}`}>
                {tool.status}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="workspace-section">
        <div className="section-heading">
          <span className="eyebrow">CREATE SOMETHING AMAZING</span>
          <h2>Your AI Workspace</h2>
          <p>Start with the tools currently available in LUMENIX AI.</p>
        </div>
        <div className="workspace">
          <div className="workspace-panel">
            <div className="panel-label">01 / CONVERSATION</div>
            <ChatInterface />
          </div>
          <div className="workspace-panel">
            <div className="panel-label">02 / IMAGE CREATION</div>
            <ImageStudio />
          </div>
          <div className="workspace-panel">
            <div className="panel-label">03 / VIDEO STUDIO</div>
            <VideoStudio proxyUrl={VIDEO_BACKEND_URL} />
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div>
          <span className="eyebrow">OUR VISION</span>
          <h2>AI should be<br /><span>accessible to everyone.</span></h2>
        </div>
        <p>
          LUMENIX AI is an independent, founder-led project focused on making
          useful AI experiences easier to discover and use. Our goal is to
          bring conversation, creativity and productivity tools together
          through a unified platform.
        </p>
      </section>

      <section className="roadmap-section" id="roadmap">
        <div className="section-heading">
          <span className="eyebrow">WHAT'S NEXT</span>
          <h2>Building the Future</h2>
          <p>Our roadmap will grow as development and resources allow.</p>
        </div>
        <div className="roadmap-grid">
          <div><span>01</span><h3>Core Experience</h3><p>Chat and image creation.</p><small>Available</small></div>
          <div><span>02</span><h3>Video Creation</h3><p>Developing a more complete video workflow.</p><small>In Development</small></div>
          <div><span>03</span><h3>Creative Expansion</h3><p>Voice, music, writing and coding tools.</p><small>Planned</small></div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#home">LUMENIX<span> AI</span></a>
        <p>Independent project · Built with a vision for accessible AI.</p>
        <small>© {new Date().getFullYear()} LUMENIX AI</small>
      </footer>
    </div>
  );
};

export default App;
