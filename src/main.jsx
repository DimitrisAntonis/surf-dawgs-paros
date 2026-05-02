import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Menu,
  Sailboat,
  Star,
  Sun,
  Waves,
  X,
} from 'lucide-react';
import { sharedContent, translations } from './content';
import './styles.css';

function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.unobserve(node);
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function LanguageToggle({ language, setLanguage }) {
  return (
    <div className="flex rounded-full border border-white/15 bg-white/10 p-1" aria-label="Choose language">
      {[
        { code: 'en', label: 'EN' },
        { code: 'el', label: 'GR' },
      ].map((item) => (
        <button
          key={item.code}
          type="button"
          className={`rounded-full px-3 py-2 text-xs font-black transition ${
            language === item.code ? 'bg-white text-ink' : 'text-white/72 hover:text-white'
          }`}
          onClick={() => setLanguage(item.code)}
          aria-pressed={language === item.code}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function WhatsAppIcon({ size = 18, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      <path d="M20.52 3.48A11.83 11.83 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.1.55 4.15 1.6 5.96L.12 24l6.32-1.66a11.9 11.9 0 0 0 5.66 1.44h.01c6.55 0 11.88-5.33 11.88-11.88a11.82 11.82 0 0 0-3.47-8.42ZM12.1 21.77h-.01a9.85 9.85 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.82 9.82 0 0 1-1.5-5.25c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47a8.88 8.88 0 0 1-1.65-2.05c-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function InstagramIcon({ size = 18, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      <rect height="18" rx="5" stroke="currentColor" strokeWidth="2" width="18" x="3" y="3" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" fill="currentColor" r="1.25" />
    </svg>
  );
}

function Header({ content, language, setLanguage }) {
  const [open, setOpen] = useState(false);
  const quickNav = content.nav.filter((item) => ['#lessons', '#prices', '#gallery', '#contact'].includes(item.href));

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/20 bg-ink/80 px-3 py-2.5 text-white shadow-2xl shadow-ink/20 backdrop-blur-md sm:px-4 sm:py-3">
        <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
          <img
            src={sharedContent.images.logo}
            alt="Surf Dawgs Paros logo"
            className="size-9 rounded-full border border-white/20 bg-black object-cover sm:size-11"
          />
          <span className="text-xs font-black uppercase tracking-[0.16em] sm:text-base">
            Surf Dawgs
          </span>
        </a>

        <div className="hidden items-center gap-5 lg:gap-7 md:flex">
          {content.nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <a
            href={sharedContent.links.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-sand"
          >
            <InstagramIcon size={17} />
            Instagram
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <button
            className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div className="mx-auto mt-2 flex max-w-7xl justify-center md:hidden">
        <div className="flex max-w-[calc(100vw-1.5rem)] rounded-full border border-ink/10 bg-white/92 p-1 shadow-lg shadow-ink/10 backdrop-blur">
          {quickNav.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-3 py-2 text-[0.72rem] font-black text-ink/78 sm:px-5 sm:text-sm">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/20 bg-ink/95 p-4 text-white shadow-surf backdrop-blur md:hidden">
          <div className="grid gap-2">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-bold transition hover:bg-white/10"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href={sharedContent.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-ink"
              onClick={closeMenu}
            >
              <InstagramIcon size={18} />
              {content.buttons.instagram}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero({ content }) {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[82svh] items-end overflow-hidden bg-ink px-4 pb-9 pt-28 text-white sm:min-h-[92svh] sm:px-8 sm:pb-14 sm:pt-32 lg:pb-20"
    >
      <img
        src={sharedContent.images.hero}
        alt="Surfer riding a wave at sunset"
        className="hero-image absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-shell to-transparent" />

      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div className="mx-auto max-w-3xl animate-hero-in text-center lg:mx-0 lg:text-left">
          <div className="mx-auto mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3 py-2 text-[0.72rem] font-bold text-white backdrop-blur sm:px-4 sm:text-sm lg:mx-0">
            <Sun size={16} className="text-sand" />
            <span className="truncate">{content.hero.eyebrow}</span>
          </div>
          <img
            src={sharedContent.images.logo}
            alt="Surf Dawgs Paros logo"
            className="logo-float mx-auto mb-4 size-20 rounded-full border border-white/25 bg-black object-cover shadow-2xl shadow-black/25 sm:size-32 lg:mx-0 lg:size-36"
          />
          <h1 className="text-balance text-[2.65rem] font-black leading-[0.96] tracking-normal sm:text-6xl lg:text-8xl">
            {content.hero.title}
          </h1>
          <p className="mx-auto mt-4 max-w-[31rem] text-pretty text-base font-semibold leading-7 text-white/86 sm:text-xl sm:leading-8 lg:mx-0 lg:max-w-2xl lg:text-2xl lg:leading-9">
            {content.hero.subtitle}
          </p>
          <div className="mt-7 grid gap-3 sm:mx-auto sm:max-w-xl sm:grid-cols-2 lg:mx-0">
            <a href={sharedContent.links.instagram} target="_blank" rel="noreferrer" className="btn-primary">
              <InstagramIcon size={19} />
              {content.buttons.instagram}
            </a>
            <a href={sharedContent.links.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary">
              <WhatsAppIcon size={19} />
              {content.buttons.whatsapp}
            </a>
          </div>
        </div>

        <div className="animate-hero-card hidden rounded-[2rem] border border-white/18 bg-white/12 p-4 shadow-surf backdrop-blur-md sm:block">
          <div className="grid grid-cols-3 gap-3">
            {content.heroStats.map((stat) => (
              <div key={stat.label} className="rounded-3xl bg-white p-4 text-center text-ink">
                <p className="text-2xl font-black text-ocean-800">{stat.value}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-ink/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-3xl bg-ink/80 p-5 text-sm font-semibold leading-6 text-white/82">
            {content.hero.note}
          </p>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}

function QuickActions({ content }) {
  return (
    <section className="bg-shell px-4 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto grid max-w-4xl grid-cols-3 gap-2 rounded-[1.75rem] border border-ocean-950/10 bg-white p-2 shadow-sm sm:gap-3 sm:p-3">
        <a href={sharedContent.links.instagram} target="_blank" rel="noreferrer" className="quick-action">
          <InstagramIcon size={18} />
          {content.quick.instagram}
        </a>
        <a href={sharedContent.links.whatsapp} target="_blank" rel="noreferrer" className="quick-action">
          <WhatsAppIcon size={18} />
          {content.quick.whatsapp}
        </a>
        <a href={sharedContent.links.maps} target="_blank" rel="noreferrer" className="quick-action">
          <MapPin size={18} />
          {content.quick.location}
        </a>
      </div>
    </section>
  );
}

function WhySurfDawgs({ content }) {
  return (
    <section id="about" className="section bg-white">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading eyebrow={content.why.eyebrow} title={content.why.title} text={content.why.text} align="center" />
        </Reveal>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {content.why.items.slice(0, 3).map((item, index) => (
            <Reveal key={item} className="compact-card" delay={index * 70}>
              <Star className="mb-3 fill-sand text-sand" size={20} />
              <p className="font-black leading-6 text-ink">{item}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-5 flex max-w-md items-center justify-center gap-3 rounded-full border border-ocean-950/10 bg-shell px-5 py-3 text-center shadow-sm" delay={220}>
          <span className="text-xs font-black uppercase tracking-[0.18em] text-sunset">Powered by</span>
          <span className="text-sm font-black text-ink">Rip Curl Greece</span>
        </Reveal>
      </div>
    </section>
  );
}

function Lessons({ content }) {
  return (
    <section id="lessons" className="section bg-white">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
          eyebrow={content.lessons.eyebrow}
          title={content.lessons.title}
          text={content.lessons.text}
          align="center"
          />
        </Reveal>
        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          {content.lessons.days.map((day, index) => (
            <Reveal as="article" key={day.title} className="condition-card" delay={index * 90}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-sunset">{day.label}</p>
                  <h3 className="mt-2 text-2xl font-black text-ink">{day.title}</h3>
                </div>
                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ocean-50 text-ocean-800">
                  {index === 0 ? <Waves size={25} /> : <Sailboat size={25} />}
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-ink/68">{day.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {day.items.map((item) => (
                  <span key={item} className="rounded-full bg-white px-3 py-2 text-xs font-black text-ink/72 shadow-sm">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-5 rounded-[1.5rem] border border-ocean-950/10 bg-shell p-5 text-center shadow-sm" delay={180}>
          <p className="mx-auto max-w-2xl text-sm font-bold leading-6 text-ink/70">{content.lessons.sunsetNote}</p>
          <p className="mt-4 text-sm font-black text-ink">{content.lessons.cta}</p>
          <div className="mt-3 grid gap-2 sm:mx-auto sm:max-w-lg sm:grid-cols-2">
            <a href={sharedContent.links.instagram} target="_blank" rel="noreferrer" className="btn-primary">
              <InstagramIcon size={18} />
              Instagram
            </a>
            <a href={sharedContent.links.whatsapp} target="_blank" rel="noreferrer" className="btn-dark">
              <WhatsAppIcon size={18} />
              WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Prices({ content }) {
  return (
    <section id="prices" className="bg-shell px-4 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={content.prices.eyebrow}
            title={content.prices.title}
            text={content.prices.text}
            align="center"
          />
        </Reveal>
        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          {content.prices.groups.map((group, index) => (
            <Reveal key={group.title} className="price-card" delay={index * 90}>
              <h3 className="text-xl font-black text-ink">{group.title}</h3>
              <div className="mt-4 divide-y divide-ocean-950/10">
                {group.items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-4 py-3">
                    <span className="text-sm font-bold leading-5 text-ink/72">{item.name}</span>
                    <span className="shrink-0 rounded-full bg-ocean-50 px-3 py-1.5 text-sm font-black text-ocean-800">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-5 max-w-2xl text-center" delay={180}>
          <p className="text-xs font-bold leading-5 text-ink/55">{content.prices.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

function WhyChooseUs({ content }) {
  return (
    <section className="section why-section">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={content.why.eyebrow}
            title={content.why.title}
            text={content.why.text}
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.why.items.map((item, index) => (
            <Reveal
              key={item}
              className="rounded-[1.75rem] border border-ocean-950/10 bg-white/82 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:shadow-surf"
              delay={index * 70}
            >
              <Star className="mb-5 fill-sand text-sand" size={22} />
              <p className="text-lg font-black text-ink">{item}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ content, language }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  const scrollToSlide = (index) => {
    const nextIndex = Math.max(0, Math.min(index, sharedContent.gallery.length - 1));
    const carousel = carouselRef.current;
    const slide = carousel?.children[nextIndex];
    slide?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActiveSlide(nextIndex);
  };

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    const firstSlide = carousel?.children[0];
    if (!carousel || !firstSlide) return;

    const gap = 16;
    const slideWidth = firstSlide.getBoundingClientRect().width + gap;
    const nextIndex = Math.round(carousel.scrollLeft / slideWidth);
    setActiveSlide(Math.max(0, Math.min(nextIndex, sharedContent.gallery.length - 1)));
  };

  return (
    <section id="gallery" className="section bg-shell">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow={content.gallery.eyebrow}
            title={content.gallery.title}
            text={content.gallery.text}
          />
        </Reveal>
        <div className="mt-10">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="gallery-carousel"
            aria-label="Surf Dawgs photo gallery"
          >
          {sharedContent.gallery.map((image, index) => (
            <Reveal
              as="figure"
              key={image.src}
              className="gallery-slide"
              delay={index * 55}
            >
              <img src={image.src} alt={image.alt[language]} className="size-full object-cover" />
            </Reveal>
          ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => scrollToSlide(activeSlide - 1)}
              aria-label="Previous gallery image"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {sharedContent.gallery.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={`carousel-dot ${activeSlide === index ? 'is-active' : ''}`}
                  onClick={() => scrollToSlide(index)}
                  aria-label={`Go to gallery image ${index + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => scrollToSlide(activeSlide + 1)}
              aria-label="Next gallery image"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews({ content }) {
  return (
    <section id="reviews" className="bg-white px-4 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <Reveal className="rounded-[1.75rem] border border-ocean-950/10 bg-shell p-5 shadow-sm sm:p-7">
          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="section-eyebrow">{content.reviews.eyebrow}</p>
              <h2 className="mt-2 text-3xl font-black leading-tight text-ink sm:text-4xl">
                {content.reviews.title}
              </h2>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-4xl font-black text-ocean-800">{content.reviews.rating}</span>
                <span className="flex text-sunset" aria-label="Five star rating">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={17} className="fill-current" />
                  ))}
                </span>
                <span className="text-sm font-black text-ink/60">{content.reviews.count}</span>
              </div>
              <p className="mt-3 text-sm font-semibold leading-6 text-ink/62">{content.reviews.text}</p>
            </div>
            <div className="reviews-rail">
              {content.reviews.quotes.map((review) => (
                <div key={review.author} className="review-card">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-ocean-50 px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-ocean-800">
                      Google
                    </span>
                    <span className="flex text-sunset" aria-label="Five star review">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} size={14} className="fill-current" />
                      ))}
                    </span>
                  </div>
                  <p className="text-sm font-bold leading-6 text-ink/78">“{review.text}”</p>
                  <div className="mt-4">
                    <p className="text-sm font-black text-ink">{review.author}</p>
                    <p className="text-xs font-bold text-ink/45">{review.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LocationContact({ content }) {
  return (
    <section id="contact" className="section bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow={content.contact.eyebrow}
            title={content.contact.title}
            text={content.contact.text}
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <a href={sharedContent.links.instagram} target="_blank" rel="noreferrer" className="btn-primary">
              <InstagramIcon size={19} />
              Instagram
            </a>
            <a href={sharedContent.links.whatsapp} target="_blank" rel="noreferrer" className="btn-dark">
              <WhatsAppIcon size={19} />
              WhatsApp
            </a>
            <a href={sharedContent.links.maps} target="_blank" rel="noreferrer" className="btn-dark">
              <MapPin size={19} />
              Location
            </a>
          </div>
        </Reveal>
        <Reveal className="map-placeholder" delay={120}>
          <img src={sharedContent.images.mapPlaceholder} alt="Beach in Paros near Surf Dawgs" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="relative z-10 max-w-md rounded-[2rem] bg-white p-6 shadow-surf">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-ocean-800">{content.location.label}</p>
            <p className="mt-3 text-2xl font-black text-ink">{content.location.address}</p>
            <p className="mt-3 font-semibold leading-7 text-ink/66">{content.location.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ content }) {
  return (
    <footer className="bg-ink px-5 pb-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-black">Surf Dawgs Paros</p>
        <p className="text-sm font-semibold text-white/58">{content.footerLine}</p>
        <a href={sharedContent.links.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-sand">
          <InstagramIcon size={17} />
          Instagram
        </a>
      </div>
    </footer>
  );
}

function StickyMobileCTA({ content }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-white/20 bg-ink/86 p-3 shadow-2xl shadow-ink/30 backdrop-blur-md md:hidden">
      <a
        href={sharedContent.links.instagram}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-sunset px-4 py-3 text-sm font-black text-white"
      >
        <InstagramIcon size={18} />
        Instagram
      </a>
      <a
        href={sharedContent.links.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-black text-ink"
      >
        <WhatsAppIcon size={18} />
        WhatsApp
      </a>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState('en');
  const content = translations[language];

  useEffect(() => {
    document.documentElement.lang = language === 'el' ? 'el' : 'en';
  }, [language]);

  return (
    <>
      <Header content={content} language={language} setLanguage={setLanguage} />
      <main>
        <Hero content={content} />
        <QuickActions content={content} />
        <WhySurfDawgs content={content} />
        <Lessons content={content} />
        <Prices content={content} />
        <Gallery content={content} language={language} />
        <Reviews content={content} />
        <LocationContact content={content} />
      </main>
      <Footer content={content} />
      <StickyMobileCTA content={content} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
