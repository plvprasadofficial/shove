import { useState } from 'react';
import './FAQ.css';
export default function FAQ({ items }) {
  const [open, setOpen] = useState(null);
  return <div className="faq-list">{items.map((item, index) => <article className={`faq-item ${open === index ? 'is-open' : ''}`} key={item.question}><button aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span>{item.question}</span><b aria-hidden="true">{open === index ? '−' : '+'}</b></button>{open === index && <p>{item.answer}</p>}</article>)}</div>;
}
