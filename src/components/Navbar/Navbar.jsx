import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
const links = [['HOME','/'],['WORK','/work'],['SERVICES','/services'],['ABOUT','/about'],['CONTACT','/contact']];
export default function Navbar() {
 const [open, setOpen] = useState(false);
 return <header className="site-nav"><div className="nav-inner container"><Link to="/" className="brand" aria-label="SHOVE home"><img src="/assets/shove.jpg" alt="SHOVE" /></Link><button className={`menu-toggle ${open?'active':''}`} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}><i/><i/></button><nav className={open?'nav-links nav-open':'nav-links'} aria-label="Main navigation">{links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link className="nav-mobile-cta" to="/contact" onClick={()=>setOpen(false)}>WORK WITH US ↗</Link></nav><Link className="nav-cta" to="/contact">WORK WITH US <span>↗</span></Link></div></header>;
}
