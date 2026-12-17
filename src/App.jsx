import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrandMark, Icon } from './Icons.jsx';
import FAQs from './FAQs.jsx';
import PatientPortal from './PatientPortal.jsx';
import Testimonials from './Testimonials.jsx';
import {
  clinicName,
  clinicTagline,
  consultationFees,
  logoUrl,
} from './branding.js';

const whatsapp = 'https://wa.me/2349033764645';
const homeServiceName = 'Home-Based Physiotherapy';
const teleServiceName = 'Telerehabilitation';
const directChat = `${whatsapp}?text=${encodeURIComponent(`Hello ${clinicName}, I would like to book a physiotherapy appointment.\nPlease confirm availability.`)}`;
const services = [
  {
    name: homeServiceName,
    icon: 'home',
    featured: true,
    label: 'OUR PRIORITY · CARE AT HOME',
    description:
      'Personalised physiotherapy in the comfort of your home in Ibadan, Lagos and Osogbo.',
  },
  {
    name: teleServiceName,
    icon: 'video',
    description:
      'Online video consultations, guided movement, and follow-up support from home.',
  },
  {
    name: 'Stroke Rehabilitation',
    icon: 'brain',
    description:
      'Step-by-step support for movement, balance, and everyday independence after a stroke.',
  },
  {
    name: 'Back Pain Treatment',
    icon: 'spine',
    description:
      'Targeted assessment and hands-on therapy built around your spine and movement.',
  },
  {
    name: 'Sports Injury Rehab',
    icon: 'movement',
    description:
      'Progressive rehabilitation to help you return safely to sport and daily activity.',
  },
  {
    name: 'Post-Surgical Rehab',
    icon: 'medical',
    description:
      'Guided recovery and strength restoration tailored to your stage after surgery.',
  },
  {
    name: 'Neck & Shoulder Pain',
    icon: 'spine',
    description:
      'Focused relief, mobility work, and practical guidance for neck and shoulder strain.',
  },
  {
    name: 'Arthritis & Joint Care',
    icon: 'medical',
    description:
      'Gentle strengthening and joint-friendly movement to ease everyday stiffness.',
  },
  {
    name: 'Paediatric Physiotherapy',
    icon: 'heart',
    description:
      'Play-based sessions helping children build coordination, balance, and confidence.',
  },
  {
    name: 'Balance & Mobility Training',
    icon: 'movement',
    description:
      'Guided stability and walking training to feel steadier on your feet every day.',
  },
  {
    name: 'Neuro-Oncology Rehabilitation',
    icon: 'brain',
    description:
      'Supportive care for strength, balance, and mobility during and after tumour treatment.',
  },
];

function Brand({ footer = false }) {
  const [failed, setFailed] = useState(false);
  if (!footer) {
    return (
      <a
        className="brand brand-header"
        href="#home"
        aria-label={`${clinicName} home`}
      >
        <span className="brand-emblem">
          <BrandMark />
        </span>
        <span className="brand-title">
          <strong>Heimric Reverie</strong>
          <small>Physioyard</small>
        </span>
      </a>
    );
  }
  return (
    <a
      className="brand brand-footer"
      href="#home"
      aria-label={`${clinicName} home`}
    >
      {failed ? (
        <span className="brand-wordmark">
          Heimric <span>Reverie</span>
          <small>Physioyard</small>
        </span>
      ) : (
        <span className="brand-logo-frame">
          <img
            className="brand-logo-image"
            src={logoUrl}
            alt={clinicName}
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
            fetchPriority="auto"
            onError={() => setFailed(true)}
          />
          <span className="brand-name-extension">Physioyard</span>
        </span>
      )}
    </a>
  );
}

const navLinks = [
  ['About us', 'about', 'heart'],
  ['Services', 'services', 'movement'],
  ['FAQs', 'faq', 'chat'],
  ['Patient portal', 'patient-portal', 'medical'],
];

function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const toggle = useRef(null);

  const highlightId = hoveredId ?? (activeSection === 'home' ? null : activeSection);

  const measureIndicator = useCallback(() => {
    const navEl = navRef.current;
    const targetEl = highlightId ? linkRefs.current[highlightId] : null;
    if (!navEl || !targetEl || window.innerWidth < 1024) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const left = targetEl.offsetLeft;
    const width = targetEl.offsetWidth;
    setIndicator((prev) =>
      prev.left === left && prev.width === width && prev.visible
        ? prev
        : { left, width, visible: true },
    );
  }, [highlightId]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    window.addEventListener('resize', measureIndicator);
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureIndicator);
      ro.observe(navEl);
    }
    document.fonts?.ready?.then(measureIndicator);
    return () => {
      window.removeEventListener('resize', measureIndicator);
      ro?.disconnect();
    };
  }, [measureIndicator]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const wideScreen = window.matchMedia('(min-width: 1024px)');
    const closeOnResize = () => {
      if (wideScreen.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    wideScreen.addEventListener('change', closeOnResize);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      wideScreen.removeEventListener('change', closeOnResize);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' has-open-menu' : ''}`}
    >
      <div className="wrap">
        <div className="nav-inner">
          <Brand />
          <nav
            ref={navRef}
            id="main-navigation"
            className={`nav-links${menuOpen ? ' nav-open' : ''}`}
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredId(null)}
          >
            <span
              className="nav-indicator"
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                width: `${indicator.width}px`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
            <a
              href="#home"
              className="mobile-home-link"
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-link-icon" aria-hidden="true">
                <Icon name="home" size={16} />
              </span>
              <span>Home</span>
            </a>
            {navLinks.map(([text, id, icon]) => (
              <a
                key={id}
                ref={(node) => {
                  if (node) linkRefs.current[id] = node;
                  else delete linkRefs.current[id];
                }}
                href={`#${id}`}
                className={activeSection === id ? 'is-active' : undefined}
                aria-current={activeSection === id ? 'page' : undefined}
                onMouseEnter={() => setHoveredId(id)}
                onFocus={() => setHoveredId(id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => {
                  setHoveredId(null);
                  setMenuOpen(false);
                }}
              >
                <span className="nav-link-icon" aria-hidden="true">
                  <Icon name={icon} size={16} />
                </span>
                <span>{text}</span>
              </a>
            ))}
            <a
              href="#booking"
              className="button button-primary mobile-book"
              onClick={() => setMenuOpen(false)}
            >
              <span>Book a visit</span>
              <Icon name="arrow" size={16} />
            </a>
          </nav>
          <div className="nav-actions">
            <a
              href="#patient-portal"
              className={`patient-nav-link${activeSection === 'patient-portal' ? ' is-active' : ''}`}
              aria-label="Patient portal"
              title="Patient portal"
              aria-current={activeSection === 'patient-portal' ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="medical" size={16} />
              <span>Patient portal</span>
            </a>
            <a href="#booking" className="button nav-book-pill desktop-book">
              <span>Book a visit</span>
              <Icon name="arrow" size={15} />
            </a>
            <button
              ref={toggle}
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero({ onSelect }) {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="hero-pill-badge">
            <span className="hero-pill-dot" aria-hidden="true" />
            Home Visits · Ibadan, Lagos &amp; Osogbo · Online Care
          </span>
          <h1>
            Move better.
            <br />
            Feel stronger.{' '}
            <span className="hero-highlight">
              Live fully.
              <span className="hero-highlight-bar" aria-hidden="true" />
            </span>
          </h1>
          <p className="hero-description">
            Personalised physiotherapy at home in Ibadan, Lagos and Osogbo, with
            online consultations through telerehabilitation. Care built around{' '}
            <strong>you and your everyday.</strong>
          </p>
          <div className="flex flex-wrap items-center gap-3 hero-buttons">
            <a
              href="#booking"
              className="button button-primary hero-cta-primary"
              onClick={() => onSelect(homeServiceName)}
            >
              <span>Book a home visit</span>
              <Icon name="arrow" size={17} />
            </a>
            <a
              href="#booking"
              className="button button-surface hero-cta-secondary"
              onClick={() => onSelect(teleServiceName)}
            >
              <span>Book online care</span>
              <Icon name="video" size={17} />
            </a>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-badges" aria-hidden="true">
              <span>
                <Icon name="home" size={15} />
              </span>
              <span>
                <Icon name="video" size={15} />
              </span>
              <span>
                <Icon name="shield" size={15} />
              </span>
            </div>
            <div>
              <strong>Ibadan, Lagos &amp; Osogbo</strong>
              <span>Home Visits &amp; Telerehabilitation · +234 903 376 4645</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-care-card">
            <div className="hero-care-header">
              <span className="hero-care-avatar" aria-hidden="true">
                <BrandMark />
              </span>
              <div className="hero-care-title">
                <strong>{clinicName}</strong>
                <span>Home Visits &amp; Telerehabilitation · WhatsApp</span>
              </div>
              <span className="hero-care-live">Available</span>
            </div>
            <div className="hero-care-body">
              <div className="hero-care-photo-wrap">
                <img
                  className="hero-care-photo"
                  src={`${import.meta.env.BASE_URL}images/home-based-physiotherapy.jpg`}
                  alt="Physiotherapist guiding a patient during a home visit"
                  width="960"
                  height="720"
                  fetchPriority="high"
                  decoding="async"
                />
                <span className="hero-care-photo-tag">
                  Your pace. Your progress.
                </span>
              </div>
              <div className="hero-chat-bubble hero-chat-in">
                <p>
                  Hello! Share what’s troubling your movement — request a home
                  visit in Ibadan, Lagos or Osogbo, or an online video consultation.
                </p>
              </div>
              <div className="hero-chat-bubble hero-chat-out">
                <p>I’d like to arrange a home physiotherapy visit.</p>
              </div>
              <a
                href={directChat}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-chat-composer"
              >
                <span>Message our clinic on WhatsApp…</span>
                <span className="hero-chat-send" aria-hidden="true">
                  <Icon name="diagonal" size={15} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    {
      icon: 'shield',
      name: 'Grounded in evidence',
      text: 'Thoughtful assessment. Informed treatment.',
    },
    {
      icon: 'movement',
      name: 'Designed around you',
      text: 'Your needs, your goals, your recovery plan.',
    },
    {
      icon: 'heart',
      name: 'Human, first and always',
      text: 'Time to listen. Space to ask questions.',
    },
  ];
  return (
    <section className="benefits" aria-label="Our approach to care">
      <div className="wrap grid gap-7 md:grid-cols-3">
        {benefits.map((item) => (
          <div className="benefit flex items-start gap-4" key={item.name}>
            <span className="benefit-icon">
              <Icon name={item.icon} size={25} />
            </span>
            <div>
              <h2>{item.name}</h2>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services({ onSelect }) {
  const priorityService = services[0];
  const specializedServices = services.slice(1);
  return (
    <section className="section services-section" id="services">
      <div className="wrap">
        <div className="section-heading flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">WHAT WE CAN HELP WITH</span>
            <h2>
              Small steps.
              <br />
              <span className="muted-heading">Meaningful progress.</span>
            </h2>
          </div>
          <p>
            Care that comes to you. Explore home-based physiotherapy and ten
            focused ways we support your recovery.
          </p>
        </div>

        <article className="service-featured-row">
          <div className="service-featured-meta">
            <span className="service-row-icon">
              <Icon name={priorityService.icon} size={22} />
            </span>
            <div>
              <span className="service-label">{priorityService.label}</span>
              <h3>{priorityService.name}</h3>
              <p>{priorityService.description}</p>
            </div>
          </div>
          <a
            href="#booking"
            className="button button-primary service-featured-cta"
            onClick={() => onSelect(priorityService.name)}
          >
            <span>Arrange a home visit</span>
            <Icon name="arrow" size={16} />
          </a>
        </article>

        <div className="service-list-grid">
          {specializedServices.map((service, index) => (
            <a
              key={service.name}
              href="#booking"
              className="service-list-item"
              onClick={() => onSelect(service.name)}
              aria-label={`Request ${service.name}`}
            >
              <div className="service-list-top">
                <span className="service-row-icon">
                  <Icon name={service.icon} size={19} />
                </span>
                <span className="service-list-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="service-list-body">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
              <span className="service-list-arrow" aria-hidden="true">
                <Icon name="arrow" size={16} />
              </span>
            </a>
          ))}
        </div>

        <div className="services-help">
          <div className="services-help-copy">
            <span className="services-help-icon">
              <Icon name="chat" size={20} />
            </span>
            <div>
              <strong>Not sure which service fits your needs?</strong>
              <p>
                Tell us how you’re feeling and we’ll guide you to the right
                starting point.
              </p>
            </div>
          </div>
          <a
            href={directChat}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-outline"
          >
            Let’s work it out together <Icon name="diagonal" size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="wrap about-grid grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="about-art">
          <span className="about-corner">THE PERSON BEHIND THE CARE</span>
          <div className="about-rings">
            <span />
            <span />
            <span />
          </div>
          <div className="about-seal">
            <BrandMark />
            <span>{clinicName.toUpperCase()}</span>
            <strong>
              Care with
              <br />
              purpose.
            </strong>
            <span>PHYSIOTHERAPY & WELLNESS</span>
          </div>
          <div className="about-art-footer">
            <span>
              Rooted in care.
              <br />
              <strong>Focused on you.</strong>
            </span>
            <Icon name="heart" size={32} />
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow">MEET YOUR PHYSIOTHERAPIST</span>
          <h2>
            A listening ear.
            <br />A helping hand.
          </h2>
          <p className="about-intro">
            Your recovery should feel personal.
            <br />
            Because it is.
          </p>
          <div className="practitioner-card">
            <h3>Ibitoye Henry Babatunde</h3>
            <span className="practitioner-title">
              Physiotherapist · {clinicName}
            </span>
          </div>
          <p>
            With experience in musculoskeletal and neurological rehabilitation,
            Henry brings a patient-centred approach to helping you move forward.
          </p>
          <p>
            At {clinicName}, we take time to understand your everyday
            challenges and build a treatment plan around what matters to you.
          </p>
          <div className="about-tags flex flex-wrap gap-2.5">
            <span>
              <Icon name="check" size={14} />
              Musculoskeletal rehabilitation
            </span>
            <span>
              <Icon name="check" size={14} />
              Neurological rehabilitation
            </span>
          </div>
          <a href="#booking" className="button button-primary about-cta">
            Meet us. Start your journey. <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function todayLocal() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function Booking({ service, onServiceChange }) {
  const [minimumDate, setMinimumDate] = useState(todayLocal);
  const [preparedUrl, setPreparedUrl] = useState('');
  const [currency, setCurrency] = useState('NGN');
  const isHomeVisit = service === homeServiceName;
  const isRemote = service === teleServiceName;
  useEffect(() => {
    setPreparedUrl('');
  }, [service]);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.fullName;
    const phone = form.elements.phone;
    const date = form.elements.date;
    const minimum = todayLocal();
    setMinimumDate(minimum);
    name.setCustomValidity(
      name.value.trim() ? '' : 'Please enter your full name.',
    );
    const phoneDigits = phone.value.replace(/\D/g, '');
    phone.setCustomValidity(
      /^\+?[\d\s().-]+$/.test(phone.value.trim()) &&
        phoneDigits.length >= 7 &&
        phoneDigits.length <= 15
        ? ''
        : 'Please enter a valid phone number.',
    );
    date.setCustomValidity(
      date.value < minimum ? 'Please choose today or a future date.' : '',
    );
    for (const field of ['location', 'area', 'timeZone']) {
      const input = form.elements[field];
      if (input) {
        input.setCustomValidity(
          input.value.trim() ? '' : 'Please complete this field.',
        );
      }
    }
    if (!form.reportValidity()) return;
    const lines = [
      `Hello ${clinicName}, I would like to request an appointment.`,
      `Name: ${name.value.trim()}`,
      `Phone: ${phone.value.trim()}`,
      `Service: ${service}`,
      `Preferred date: ${date.value}`,
      `Location: ${form.elements.location.value.trim()}`,
    ];
    for (const [field, label] of [
      ['area', 'Area / neighbourhood'],
      ['mobility', 'Mobility / access needs'],
      ['concern', 'Main concern'],
      ['preferredTime', 'Preferred time'],
      ['timeZone', 'Time zone'],
    ]) {
      const value = form.elements[field]?.value.trim();
      if (value) lines.push(`${label}: ${value}`);
    }
    lines.push('Please confirm availability.');
    const message = lines.join('\n');
    const url = `${whatsapp}?text=${encodeURIComponent(message)}`;
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }
  function clearFeedback(event) {
    event.target.setCustomValidity?.('');
    setPreparedUrl('');
  }
  return (
    <section className="section booking-section" id="booking">
      <div className="wrap booking-grid grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="booking-copy">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
                    <h2>
            Let’s get you
            <br />
            moving again.
          </h2>
          <p>
            Request a home visit in Ibadan, Lagos or Osogbo, or choose telerehabilitation
            for an online consultation. Share your preferences and we’ll confirm
            availability and the next steps.
          </p>
          <div className="booking-detail">
            <span>
              <Icon name="calendar" size={23} />
            </span>
            <div>
              <strong>A time that works for you</strong>
              <p>Request a date. We’ll confirm availability.</p>
            </div>
          </div>
          <div className="booking-detail">
            <span>
              <Icon name="chat" size={23} />
            </span>
            <div>
              <strong>A real conversation</strong>
              <p>Your request goes straight to us on WhatsApp.</p>
            </div>
          </div>
          <a
            href={directChat}
            target="_blank"
            rel="noopener noreferrer"
            className="booking-direct"
          >
            Prefer to chat first? Say hello <Icon name="diagonal" size={16} />
          </a>
          <a href="#patient-portal" className="booking-private">Prepare your health report in your patient space <Icon name="arrow" size={16} /></a>
          <div className="booking-watermark" aria-hidden="true">
            HR.
          </div>
        </div>
        <form
          className="booking-form"
          onSubmit={submit}
          onInput={clearFeedback}
        >
          <div className="form-title">
            <div>
              <span className="eyebrow">LET’S MAKE A START</span>
              <h3>Request an appointment</h3>
            </div>
            <span className="form-title-icon">
              <Icon name="calendar" size={25} />
            </span>
          </div>
          <div className="form-fields grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <div className="field sm:col-span-2">
              <label htmlFor="full-name">
                Full name <span>*</span>
              </label>
              <input
                id="full-name"
                name="fullName"
                autoComplete="name"
                placeholder="First name, middle name and last name"
                aria-describedby="full-name-hint"
                maxLength={100}
                required
              />
              <p className="field-hint" id="full-name-hint">
                Use your first name, middle name (if any) and last name.
              </p>
            </div>
            <div className="field sm:col-span-2">
              <label htmlFor="phone">
                Phone number <span>*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="e.g. +234 903 376 4645"
                maxLength={25}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="service">How can we help?</label>
              <select
                id="service"
                name="service"
                value={service}
                onChange={(event) => {
                  onServiceChange(event.target.value);
                  setPreparedUrl('');
                }}
              >
                {services.map((item) => (
                  <option key={item.name}>{item.name}</option>
                ))}
                <option>General consultation</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="date">
                Preferred date <span>*</span>
              </label>
              <input
                id="date"
                name="date"
                type="date"
                min={minimumDate}
                onFocus={() => setMinimumDate(todayLocal())}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="appointment-location">
                {isRemote ? 'City and country' : 'Appointment city'} <span>*</span>
              </label>
              {isRemote ? (
                <input
                  id="appointment-location"
                  name="location"
                  autoComplete="off"
                  placeholder="e.g. London, United Kingdom"
                  maxLength={120}
                  required
                />
                            ) : (
                <select id="appointment-location" name="location" required defaultValue="">
                  <option value="" disabled>Choose a city</option>
                  <option>Ibadan</option>
                  <option>Lagos</option>
                  <option>Osogbo</option>
                </select>
              )}
            </div>
            <div className="field">
              <label htmlFor="consultation-currency">Consultation currency</label>
              <select
                id="consultation-currency"
                name="currency"
                value={currency}
                onChange={(event) => {
                  setCurrency(event.target.value);
                  setPreparedUrl('');
                }}
              >
                <option value="NGN">NGN — Nigerian naira</option>
                <option value="USD">USD — US dollar</option>
              </select>
            </div>
            {isHomeVisit && (
              <fieldset className="home-visit-fields grid gap-x-4 gap-y-5 sm:col-span-2 sm:grid-cols-2">
                <legend>Plan your home visit</legend>
                <div className="field">
                  <label htmlFor="home-area">Area / neighbourhood <span>*</span></label>
                  <input
                    id="home-area"
                    name="area"
                    placeholder="e.g. Bodija or Lekki"
                    maxLength={120}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="home-mobility">Mobility / access needs</label>
                  <select id="home-mobility" name="mobility" defaultValue="">
                    <option value="">Select if helpful</option>
                    <option>Walk independently</option>
                    <option>Need help with walking or transfers</option>
                    <option>Use a wheelchair or walking aid</option>
                    <option>Prefer to discuss with the physiotherapist</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="home-time">Preferred time (optional)</label>
                  <input id="home-time" name="preferredTime" type="time" />
                </div>
                <div className="field sm:col-span-2">
                  <label htmlFor="home-concern">Main concern (optional)</label>
                  <textarea
                    id="home-concern"
                    name="concern"
                    rows={3}
                    maxLength={400}
                    placeholder="Briefly describe what you would like help with."
                    aria-describedby="home-request-hint"
                  />
                  <p className="field-hint" id="home-request-hint">
                    These details will be included in your WhatsApp draft for you
                    to review before sending. Keep detailed medical history for
                    your consultation.
                  </p>
                </div>
              </fieldset>
            )}
            {isRemote && (
              <>
                <div className="field">
                  <label htmlFor="online-time">Preferred time <span>*</span></label>
                  <input id="online-time" name="preferredTime" type="time" required />
                </div>
                <div className="field">
                  <label htmlFor="online-time-zone">Your time zone <span>*</span></label>
                  <input
                    id="online-time-zone"
                    name="timeZone"
                    defaultValue={Intl.DateTimeFormat().resolvedOptions().timeZone}
                    placeholder="e.g. Europe/London"
                    maxLength={80}
                    required
                  />
                  <p className="field-hint">Your preferred date and time are in this time zone.</p>
                </div>
              </>
            )}
          </div>
          <p className="consultation-fee">
            <span>Consultation fee</span>
            <strong>
              <span>{consultationFees[currency]}</span>
              <small>or {consultationFees[currency === 'NGN' ? 'USD' : 'NGN']}</small>
            </strong>
          </p>
          <button type="submit" className="button button-primary w-full">
            Continue to WhatsApp <Icon name="arrow" size={18} />
          </button>
          <p className="form-hint">
            <Icon name="shield" size={15} />
            <span>
              This opens WhatsApp for you to send your request. Your appointment
              is confirmed when we reply. Please keep medical details for your
              consultation.
            </span>
          </p>
          {preparedUrl && (
            <p role="status" className="form-feedback">
              Your message is ready.{' '}
              <a href={preparedUrl} target="_blank" rel="noopener noreferrer">
                Open WhatsApp
              </a>{' '}
              if a new tab didn’t open.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = [
    ['Our services', 'services'],
    ['About us', 'about'],
    ['FAQs', 'faq'],
    ['Patient portal', 'patient-portal'],
    ['Book a visit', 'booking'],
  ];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="footer-brand-block">
            <Brand footer />
            <p>{clinicTagline}</p>
          </div>
          <a href="#booking" className="footer-cta">
            Here’s to your next step.{' '}
            <span>
              <Icon name="diagonal" size={21} />
            </span>
          </a>
        </div>

        <div className="footer-contact-grid" aria-label="Direct contact details">
          <a href="tel:+2349033764645" className="footer-contact-card">
            <span className="footer-contact-icon">
              <Icon name="phone" size={18} />
            </span>
            <span className="footer-contact-meta">
              <small>CALL US</small>
              <strong>+234 903 376 4645</strong>
            </span>
            <Icon name="diagonal" size={15} className="footer-contact-arrow" />
          </a>

          <a
            href="mailto:heimricreverieng@gmail.com"
            className="footer-contact-card"
          >
            <span className="footer-contact-icon">
              <Icon name="mail" size={18} />
            </span>
            <span className="footer-contact-meta">
              <small>EMAIL US</small>
              <strong>heimricreverieng@gmail.com</strong>
            </span>
            <Icon name="diagonal" size={15} className="footer-contact-arrow" />
          </a>

                    <a
            href={directChat}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-card"
          >
            <span className="footer-contact-icon">
              <Icon name="chat" size={18} />
            </span>
            <span className="footer-contact-meta">
              <small>WHATSAPP · IBADAN, LAGOS, OSOGBO & ONLINE</small>
              <strong>Chat with our clinic</strong>
            </span>
            <Icon name="diagonal" size={15} className="footer-contact-arrow" />
          </a>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <div className="footer-bottom flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {clinicName}.
          </p>
          <span>Made for movement. Built around you.</span>
          <a href="#home" className="footer-top-link">
            Back to top <Icon name="arrow" size={14} className="-rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}

const sectionNames = {
  home: 'Home',
  about: 'About us',
  services: 'Our services',
  faq: 'FAQs',
  'patient-portal': 'Patient portal',
  testimonials: 'Patient experiences',
  booking: 'Book a visit',
};

export default function App() {
  const [service, setService] = useState(homeServiceName);
  const [activeSection, setActiveSection] = useState('home');
  const sectionAnimation = useRef(null);

  useEffect(() => {
    const ids = [
      'home',
      'services',
      'about',
      'faq',
      'patient-portal',
      'booking',
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.2, 0.5] },
    );
    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const startSection = useCallback((id, updateHistory = true) => {
    const target = document.getElementById(id);
    if (!target || !sectionNames[id]) return;
    if (updateHistory && window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
    sectionAnimation.current?.cancel();
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sectionAnimation.current = target.animate(
        [
          { opacity: 0.7, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 260, easing: 'ease-out' },
      );
    }
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (sectionNames[id]) {
      document.getElementById(id)?.scrollIntoView({
        behavior: 'instant',
        block: 'start',
      });
    }
  }, []);

  function navigateSection(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || link.target === '_blank' || link.hasAttribute('download'))
      return;
    const id = link.getAttribute('href').slice(1);
    if (!sectionNames[id] || !document.getElementById(id)) return;
    event.preventDefault();
    startSection(id);
  }

  useEffect(() => {
    const onHashChange = () =>
      startSection(window.location.hash.slice(1) || 'home', false);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [startSection]);

  useEffect(() => () => sectionAnimation.current?.cancel(), []);

  return (
    <div
      className="site-shell is-ready"
      onClick={navigateSection}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header activeSection={activeSection} />
      <main id="main" tabIndex={-1}>
        <Hero onSelect={setService} />
        <Benefits />
        <Services onSelect={setService} />
        <About />
        <FAQs chatUrl={directChat} />
        <Testimonials />
        <PatientPortal />
        <Booking service={service} onServiceChange={setService} />
      </main>
      <Footer />
    </div>
  );
}
