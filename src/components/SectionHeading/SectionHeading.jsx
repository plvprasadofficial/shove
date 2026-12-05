import './SectionHeading.css';
export default function SectionHeading({ eyebrow, title, text, dark = false }) {
  return <div className={`section-head ${dark ? 'section-head-dark' : ''}`}><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}
