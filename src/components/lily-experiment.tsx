import { useRef, useState } from 'react';
import { Check, Code2, Copy, Download, Maximize2, Pause, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import lilySource from '@/assets/lily.html?raw';

// The user's artwork runs in an opaque-origin iframe, never in the portfolio's document.
const bridge = `<script>
if (!gl) { document.body.innerHTML = '<p style="color:#eee;font:16px monospace;padding:30px">This artwork needs WebGL. Try a browser with hardware acceleration enabled.</p>'; }
if (matchMedia('(prefers-reduced-motion: reduce)').matches) paused = true;
addEventListener('message', function(e) {
 if(e.source !== parent) return;
 if(e.data === 'pause') paused = true;
 if(e.data === 'play') paused = false;
 if(e.data === 'reset') { t = 0; mouse.tx = 0; mouse.ty = 0; }
});
<\/script>`;
// Guard the original script before it attempts any WebGL operations.
const runnableSource = lilySource.replace("const TAU = Math.PI * 2;", "if (!document.getElementById('gl').getContext('webgl')) { document.body.innerHTML = '<p style=\"color:#eee;font:16px monospace;padding:30px\">This artwork needs WebGL. Try enabling hardware acceleration.</p>'; throw new Error('WebGL unavailable'); }\nconst TAU = Math.PI * 2;").replace('</body>', `${bridge}</body>`);

export function LilyBackdrop() {
  return <iframe className="lily-backdrop" title="Animated lilies" srcDoc={runnableSource} sandbox="allow-scripts" />;
}

export function LilyExperiment({ compact = false }: { compact?: boolean }) {
  const [view, setView] = useState<'live' | 'code'>('live');
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);
  const container = useRef<HTMLDivElement>(null);
  async function copy() {
    try { await navigator.clipboard.writeText(lilySource); setCopied(true); setCopyError(false); window.setTimeout(() => setCopied(false), 2000); }
    catch { setCopyError(true); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([lilySource], { type: 'text/html' }));
    const link = document.createElement('a'); link.href = url; link.download = 'lily.html'; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className={`experiment ${compact ? 'experiment-compact' : ''}`} ref={container}>
    <div className="experiment-toolbar">
      <div className="view-tabs">
        <Button variant="ghost" aria-pressed={view === 'live'} onClick={() => setView('live')}><Play /> Live</Button>
        <Button variant="ghost" aria-pressed={view === 'code'} onClick={() => setView('code')}><Code2 /> Source code</Button>
      </div>
      <span className="file-name">lily.html</span>
      <div className="tool-actions">
        {view === 'live' ? <>
          <Button variant="ghost" size="icon" title={paused ? 'Play animation' : 'Pause animation'} aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => { iframe.current?.contentWindow?.postMessage(paused ? 'play' : 'pause', '*'); setPaused(!paused); }}>{paused ? <Play /> : <Pause />}</Button>
          <Button variant="ghost" size="icon" title="Restart animation" aria-label="Restart animation" onClick={() => iframe.current?.contentWindow?.postMessage('reset', '*')}><RotateCcw /></Button>
          <Button variant="ghost" size="icon" title="Fullscreen artwork" aria-label="Fullscreen artwork" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void container.current?.requestFullscreen().catch(() => {}); }}><Maximize2 /></Button>
        </> : <Button variant="ghost" size="icon" title="Copy source code" aria-label="Copy source code" onClick={() => void copy()}>{copied ? <Check /> : <Copy />}</Button>}
        <Button variant="ghost" size="icon" title="Download original HTML" aria-label="Download original HTML" onClick={download}><Download /></Button>
      </div>
    </div>
    <div className="experiment-stage">
      <iframe ref={iframe} title="Lily Point-Lines live artwork" srcDoc={runnableSource} sandbox="allow-scripts" loading={compact ? 'lazy' : 'eager'} className={view === 'code' ? 'artwork-hidden' : ''} onLoad={() => { const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; setPaused(reduced); if (reduced) iframe.current?.contentWindow?.postMessage('pause', '*'); }} />
      {view === 'code' && <pre tabIndex={0} aria-label="Original lily HTML source"><code>{lilySource}</code></pre>}
    </div>
    <div className="experiment-status"><span><i /> {view === 'code' ? 'ORIGINAL SOURCE' : paused ? 'PAUSED' : 'LIVE RENDER'}</span><span>{copyError ? 'Copy unavailable — download the HTML instead.' : copied ? 'Copied to clipboard' : 'HTML / JAVASCRIPT / WEBGL'}</span></div>
  </div>;
}
