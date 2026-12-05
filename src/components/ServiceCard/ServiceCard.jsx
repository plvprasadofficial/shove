import { Link } from 'react-router-dom';
import './ServiceCard.css';
export default function ServiceCard({ service }) {
  const to = '/services';
  return <Link className="service-card" to={to}><span className="service-number">{service.number}</span><span className="service-mark">{service.mark}</span><div><h3>{service.title}</h3><p>{service.short}</p></div><span className="service-arrow" aria-hidden="true">↗</span></Link>;
}
