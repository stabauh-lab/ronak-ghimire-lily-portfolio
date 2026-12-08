import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Asterisk } from 'lucide-react';

export function PortfolioHeader() {
  return <header className="site-header"><Link to="/" className="wordmark" aria-label="Ronak Ghimire home">rg<span>.</span><Asterisk /></Link><nav aria-label="Main navigation"><Link to="/" activeOptions={{ exact: true }}>Home</Link><Link to="/playground">Playground</Link><Link to="/about">About me <ArrowUpRight /></Link></nav></header>;
}
export function PortfolioFooter() {
  return <footer className="site-footer"><Link to="/" className="footer-name">RONAK GHIMIRE<span>Developer. Creator. Still figuring it out.</span></Link><span className="footer-note">NO BIG CLAIMS. JUST ME.<Asterisk /></span></footer>;
}
