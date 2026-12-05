import { useState, useRef, useEffect } from 'react';
import Button from '../../components/Button/Button.jsx';
import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx';
import VideoCard from '../../components/VideoCard/VideoCard.jsx';
import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx';
import FAQ from '../../components/FAQ/FAQ.jsx';
import { services } from '../../data/services.js';
import { portfolio } from '../../data/portfolio.js';
import { faq } from '../../data/faq.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import './Home.css';

export default function Home() {
  usePageMeta('Vertical Media Production');
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      // Ensure muted DOM property is explicitly true for mobile & desktop autoplay policies
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
          setVideoLoaded(true);
        }).catch(() => {
          // Fallback or browser policy waiting for interaction
        });
      }
    }
  }, []);

  const togglePlayback = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  };

  return (
    <>
      <section className="home-hero">
        <div className={`hero-video-container ${videoLoaded ? 'is-loaded' : ''}`}>
          <video
            ref={videoRef}
            className="hero-background-video"
            autoPlay
            muted
            loop
            playsInline
            onLoadedData={() => setVideoLoaded(true)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            aria-label="SHOVE vertical media showcase reel"
          >
            <source src="/videos/hero-background.mp4" type="video/mp4" />
            <source src="/videos/hero-background.webm" type="video/webm" />
          </video>
          <div className="hero-video-overlay" aria-hidden="true" />
          <div className="hero-video-grain" aria-hidden="true" />

          <button
            type="button"
            className="hero-video-toggle"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          >
            <span className="toggle-icon">{isPlaying ? '❚❚' : '▶'}</span>
            <span className="toggle-label">{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>
        </div>

        <div className="hero-grid container">
          <div className="hero-copy">
            <p className="eyebrow">SHOVE / VERTICAL MEDIA PRODUCTION</p>
            <h1>VERTICAL<br/>CONTENT THAT<br/>MAKES PEOPLE<br/><em>STOP.</em></h1>
            <p className="hero-description">
              Social-first video production for brands, businesses, and creators.
              Planned for the way people watch, shaped around the story you want to tell.
            </p>
            <div className="hero-actions">
              <Button to="/work" variant="red">EXPLORE OUR WORK</Button>
              <Button to="/contact" variant="outline">GET A QUOTE</Button>
            </div>
            <p className="hero-service-line">
              PROMOTIONAL REELS <i>•</i> UGC <i>•</i> EVENTS <i>•</i> BRAND CAMPAIGNS
            </p>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <p>CONTENT BUILT FOR BRANDS THAT WANT TO STAND OUT.</p>
          <div>
            <span>BRANDS</span>
            <span>BUSINESSES</span>
            <span>CREATORS</span>
            <span>ARTISTS</span>
            <span>EVENTS</span>
          </div>
        </div>
      </section>

      <section className="work-section section">
        <div className="container">
          <SectionHeading
            eyebrow="SHOVE / SAMPLE VERTICAL VIDEO WORK"
            title={<>SAMPLE VERTICAL<br/>VIDEO WORK</>}
            text="A selection of visual studies across promotional reels, creator-style content, events, and brand campaigns. Demonstration placeholders are clearly marked until SHOVE project footage is added."
          />
          <div className="home-work-grid">
            {portfolio.slice(0, 4).map((item) => (
              <VideoCard item={item} key={item.id} />
            ))}
          </div>
          <div className="center-link">
            <Button to="/work">VIEW ALL WORK</Button>
          </div>
        </div>
      </section>

      <section className="services-section section">
        <div className="container">
          <SectionHeading
            eyebrow="03 / WHAT WE DO"
            title={<>WHAT WE BRING<br/>TO THE <em>frame.</em></>}
            text="One creative partner for the formats your story needs."
          />
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard service={service} key={service.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="container why-grid">
          <p className="eyebrow">05 / THE SHOVE APPROACH</p>
          <h2>WHY<br/><em>SHOVE?</em></h2>
          <div className="why-list">
            <p><b>01</b> Vertical-first thinking</p>
            <p><b>02</b> Creative storytelling</p>
            <p><b>03</b> Care in every detail</p>
            <p><b>04</b> Made for modern platforms</p>
            <p><b>05</b> One partner across formats</p>
          </div>
        </div>
      </section>

      <section className="faq-section section">
        <div className="container faq-layout">
          <div>
            <p className="eyebrow">06 / QUESTIONS, ANSWERED</p>
            <h2 className="display">A FEW<br/>GOOD <em>answers.</em></h2>
            <p className="lead">Have another question? We’re one email away.</p>
            <a className="inline-email" href="mailto:weareshove@gmail.com">weareshove@gmail.com ↗</a>
          </div>
          <FAQ items={faq} />
        </div>
      </section>
    </>
  );
}
