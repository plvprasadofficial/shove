import { Link } from 'react-router-dom';
import './Button.css';
export default function Button({ children, to = '/contact', href, variant = '', className = '' }) {
  const classes = `pill-link ${variant} ${className}`.trim();
  return href ? <a className={classes} href={href}>{children}<span className="arrow" aria-hidden="true">↗</span></a> : <Link className={classes} to={to}>{children}<span className="arrow" aria-hidden="true">↗</span></Link>;
}
