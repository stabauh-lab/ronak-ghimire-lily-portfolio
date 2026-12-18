import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Code2, Video, Clapperboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { portfolioHead } from '@/lib/portfolio-meta';
import portrait from '@/assets/ronak-portrait.jpeg.asset.json';
import { BestFriends } from '@/components/best-friends';

export const Route = createFileRoute('/about')({
  component: About,
  head: () => portfolioHead('About Ronak — Developer & Content Creator', 'Meet Ronak Ghimire: a berojgar developer, video uploader, and content creator who likes making things.', '/about'),
});
function About() {
  return <main className="about-page"><div className="page-heading"><div><span className="eyebrow">[ 02 — THE PERSON ]</span><h1>HEY, I’M RONAK<span>.</span></h1></div></div><div className="about-layout"><figure><img src={portrait.url} alt="Ronak Ghimire’s black-and-white portrait" width={1024} height={1024} fetchPriority="high" /><figcaption>ME, AWAY FROM THE KEYBOARD.</figcaption></figure><div className="about-story"><span className="handwritten">professionally berojgar.</span><h2>Developer by curiosity.<br />Creator by habit.</h2><p>I’m Ronak Ghimire. A berojgar developer and content creator. Most days, you’ll find me uploading videos, messing around with code, or trying out an idea that probably didn’t need to exist.</p><p>This is my little corner of the internet. The things I make, the things I try, and a bit of the person behind them.</p><div className="identity-list"><div><Code2 /><span>DEVELOPER</span><span>I make things with code.</span></div><div><Video /><span>VIDEO UPLOADER</span><span>My main job, honestly.</span></div><div><Clapperboard /><span>CONTENT CREATOR</span><span>Ideas worth putting out there.</span></div></div><Button asChild size="lg"><Link to="/playground">See what I’m making <ArrowUpRight /></Link></Button></div></div><BestFriends /></main>;
}
