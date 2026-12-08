import { createFileRoute } from '@tanstack/react-router';
import { Asterisk } from 'lucide-react';
import { LilyExperiment } from '@/components/lily-experiment';
import { portfolioHead } from '@/lib/portfolio-meta';

export const Route = createFileRoute('/playground')({
  component: Playground,
  head: () => portfolioHead('Playground — Ronak Ghimire', 'Live creative coding by Ronak Ghimire. Explore Lily Point-Lines and view or download the original HTML.', '/playground'),
});
function Playground() {
  return <main className="playground-page"><div className="page-heading"><div><span className="eyebrow">[ 01 — CREATIVE CODING ]</span><h1>THE PLAYGROUND<span>.</span></h1></div><Asterisk /></div><div className="playground-intro"><h2>Lily Point-Lines</h2><p>Points, lines, and a little bit of life.</p><span>HTML / JAVASCRIPT / WEBGL</span></div><LilyExperiment /><div className="project-caption"><p>A living lily made entirely with code. No image. No video. Just an experiment.</p><span>RONAK GHIMIRE / 2026</span></div></main>;
}
