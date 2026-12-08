import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Asterisk, Youtube, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { socialLinks } from '@/lib/social-links';

export function PortfolioHeader() {
  return <header className="site-header"><Link to="/" className="wordmark" aria-label="Ronak Ghimire home">rg<span>.</span><Asterisk /></Link><nav aria-label="Main navigation"><Link to="/" activeOptions={{ exact: true }}>Home</Link><Link to="/playground">Playground</Link><Link to="/about">About me <ArrowUpRight /></Link></nav></header>;
}
export function PortfolioFooter() {
  return <footer className="site-footer"><Link to="/" className="footer-name">RONAK GHIMIRE<span>I am not existed in this world</span></Link><div className="footer-socials"><Button asChild variant="ghost" size="icon"><a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" title="YouTube @techxo5" aria-label="YouTube @techxo5"><Youtube /></a></Button><Button asChild variant="ghost" size="icon"><a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" title="Instagram @ronak_jerk" aria-label="Instagram @ronak_jerk"><Instagram /></a></Button></div><span className="footer-note">NO BIG CLAIMS. JUST ME.<Asterisk /></span></footer>;
}
