import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Asterisk, Code2, Video, Heart, Youtube, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LilyBackdrop } from '@/components/lily-experiment';
import { socialLinks } from '@/lib/social-links';
import { portfolioHead } from '@/lib/portfolio-meta';
import portrait from '@/assets/ronak-portrait.jpeg.asset.json';
import { BestFriends } from '@/components/best-friends';

export const Route = createFileRoute('/')({
  component: Index,
  head: () => portfolioHead('Ronak Ghimire — Developer & Content Creator', 'Berojgar developer, video uploader, and content creator. A look inside Ronak Ghimire’s creative experiments.', '/'),
});

function Index() {
  const [intro, setIntro] = useState<'question' | 'love' | 'done'>('question');
  if (intro !== 'done') return <main className="opening-scene">
    <LilyBackdrop />
    <div className="opening-content">
      <span className="eyebrow">RONAK GHIMIRE / A LITTLE HELLO</span>
      {intro === 'question' ? <>
        <h1>Are you a girl<span>?</span></h1>
        <div className="opening-actions"><Button size="lg" onClick={() => setIntro('love')}><Heart /> Yes</Button><Button size="lg" variant="outline" onClick={() => setIntro('done')}>No, just visiting <ArrowUpRight /></Button></div>
        <Button variant="link" onClick={() => setIntro('done')}>Skip to portfolio</Button>
      </> : <>
        <Heart className="opening-heart" />
        <h1>I love you<span>.</span></h1>
        <p className="love-line">We are made together.</p>
        <Button size="lg" onClick={() => setIntro('done')}>Meet Ronak <ArrowUpRight /></Button>
      </>}
    </div>
  </main>;
  return <main>
    <section className="portrait-hero">
      <img className="hero-portrait" src={portrait.url} alt="Black-and-white portrait of Ronak Ghimire" width={1024} height={1024} fetchPriority="high" />
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow"><span className="live-dot" /> INDEPENDENT DEVELOPER & CREATOR</div>
        <h1>RONAK<br /><span>GHIMIRE<span className="name-period">.</span></span></h1>
        <div className="hero-description"><span className="handwritten">professionally berojgar.</span><p>I write a little code. Upload a lot of videos.<br />And make things just because I can.</p></div>
        <div className="hero-socials"><Button asChild size="lg" className="hero-cta"><a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer"><Youtube /> My YouTube <ArrowUpRight /></a></Button><Button asChild variant="ghost" className="hero-cta"><a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer"><Instagram /> @ronak_jerk</a></Button></div>
      </div>
      <span className="portrait-caption">01 / THE PERSON BEHIND THE SCREEN</span>
      <div className="hero-bottom"><span>CODE. CREATE. REPEAT.</span><Button variant="ghost" size="icon" aria-label="Scroll to lilies" title="Lilies" onClick={() => document.getElementById('home-lilies')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ArrowDown /></Button><span>SCROLL A LITTLE</span></div>
    </section>
    <div className="ticker" aria-label="Developer, video uploader, content creator"><span><Code2 /> BEROJGAR DEVELOPER <Asterisk /> VIDEO UPLOADER <Video /> CONTENT CREATOR <Asterisk /> MADE OF CURIOSITY <Code2 /> BEROJGAR DEVELOPER <Asterisk /></span></div>
    <section className="home-lilies" id="home-lilies" aria-label="Animated lilies">
      <LilyBackdrop />
      <span className="lily-note handwritten">some flowers for you.</span>
      <Button asChild variant="ghost" className="lily-source-link"><Link to="/playground"><Code2 /> View the code <ArrowUpRight /></Link></Button>
    </section>
    <BestFriends />
    <section className="about-strip"><Asterisk className="about-asterisk" /><div><span className="eyebrow">NOT A COMPANY. NOT A BRAND.</span><h2>Just a guy with a camera,<br />a keyboard, and too many ideas.</h2><Button asChild variant="link"><Link to="/about">A little more about me <ArrowUpRight /></Link></Button></div></section>
  </main>;
}
