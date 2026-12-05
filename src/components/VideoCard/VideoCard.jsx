import { Link } from 'react-router-dom';
import './VideoCard.css';
export default function VideoCard({ item }) {
  return <Link to="/work" className={`video-card ${item.shape === 'wide' ? 'video-card-wide' : ''}`} aria-label={`${item.title}, demonstration placeholder`}>
    <div className={`video-art art-${item.tone}`}><span className="art-label">SHOVE / VISUAL STUDY</span><span className="art-sun"/><span className="art-orbit"/><span className="art-glyph">{item.id % 2 ? 'S' : '↗'}</span><span className="play-mark" aria-hidden="true">▶</span><span className="placeholder-tag">DEMO PLACEHOLDER</span></div>
    <div className="video-caption"><div><p>{item.category}</p><h3>{item.title}</h3></div><span className="arrow" aria-hidden="true">↗</span></div>
  </Link>;
}
