import Button from '../Button/Button.jsx';
import './CTASection.css';
export default function CTASection({ title = "Have an idea? Let's make it happen.", text = "Tell us what you're imagining. We'll help bring it to life." }) {
 return <section className="cta-section"><div className="container cta-inner"><p className="eyebrow">GOOD THINGS START WITH A CONVERSATION</p><h2>{title}</h2><p className="cta-copy">{text}</p><Button variant="light">WORK WITH US</Button><a className="cta-email" href="mailto:weareshove@gmail.com">weareshove@gmail.com ↗</a><span className="cta-stamp" aria-hidden="true">S<br/>✳</span></div></section>;
}
