import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUpRight, Asterisk, Code2, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LilyExperiment } from '@/components/lily-experiment';
import { portfolioHead } from '@/lib/portfolio-meta';
import portrait from '@/assets/ronak-portrait.jpeg.asset.json';

export const Route = createFileRoute('/')({
  component: Index,
  head: () => portfolioHead('Ronak Ghimire — Developer & Content Creator', 'Berojgar developer, video uploader, and content creator. A look inside Ronak Ghimire’s creative experiments.', '/'),
});

function Index() {
  return <main>
    <section className="portrait-hero">
      <img className="hero-portrait" src={portrait.url} alt="Black-and-white portrait of Ronak Ghimire" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow"><span className="live-dot" /> INDEPENDENT DEVELOPER & CREATOR</div>
        <h1>RONAK<br /><span>GHIMIRE<span className="name-period">.</span></span></h1>
        <div className="hero-description"><span className="handwritten">professionally berojgar.</span><p>I write a little code. Upload a lot of videos.<br />And make things just because I can.</p></div>
        <Button asChild size="lg" className="hero-cta"><Link to="/playground">Explore my playground <ArrowUpRight /></Link></Button>
      </div>
      <span className="portrait-caption">01 / THE PERSON BEHIND THE SCREEN</span>
      <div className="hero-bottom"><span>CODE. CREATE. REPEAT.</span><Button variant="ghost" size="icon" aria-label="Scroll to selected experiment" title="Selected experiment" onClick={() => document.getElementById('selected-work')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ArrowDown /></Button><span>SCROLL A LITTLE</span></div>
    </section>
    <div className="ticker" aria-label="Developer, video uploader, content creator"><span><Code2 /> BEROJGAR DEVELOPER <Asterisk /> VIDEO UPLOADER <Video /> CONTENT CREATOR <Asterisk /> MADE OF CURIOSITY <Code2 /> BEROJGAR DEVELOPER <Asterisk /></span></div>
    <section className="work-section" id="selected-work">
      <div className="section-heading"><div><span className="eyebrow">A LITTLE SOMETHING I MADE</span><h2>Less talking.<br /><span>More experimenting.</span></h2></div><span className="section-index">[ 01 — PLAYGROUND ]</span></div>
      <div className="project-heading"><div><span className="project-number">01</span><h3>Lily Point-Lines</h3><span className="project-category">CREATIVE CODING</span></div><Button asChild variant="ghost"><Link to="/playground">Open experiment <ArrowUpRight /></Link></Button></div>
      <LilyExperiment compact />
      <div className="project-caption"><p>A lily, built from points and lines. A small experiment in making code feel alive.</p><span>2026 / WEBGL</span></div>
    </section>
    <section className="about-strip"><Asterisk className="about-asterisk" /><div><span className="eyebrow">NOT A COMPANY. NOT A BRAND.</span><h2>Just a guy with a camera,<br />a keyboard, and too many ideas.</h2><Button asChild variant="link"><Link to="/about">A little more about me <ArrowUpRight /></Link></Button></div></section>
  </main>;
}
