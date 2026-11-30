'use client';



import React, { useState, useEffect } from 'react';

import { LazyMotion, domAnimation, m, AnimatePresence, useReducedMotion } from 'framer-motion';

import Dashboard from '@/components/Dashboard';

import {

  KeyRound,

  ArrowRight,

  AlertCircle,

  Eye,

  EyeOff,

  Loader2,

  RefreshCw,

  MessageCircle,

  BarChart3,

  Phone,

  Mail,

  X,

} from 'lucide-react';

import { INFO_CONTENT } from '@/lib/utils';

import { useModalLock, useHistoryModal } from '@/lib/hooks';

import { EASE_OUT_EXPO, backdropVariants, modalVariants } from '@/lib/motion';

import '../styles/login.css';



const API_SCRIPT_URL =

  'https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec';



const MarqueeCards = React.memo(() => (

  <>

    <div className="kl-card">

      <div className="kl-card-icon" aria-hidden="true">

        <RefreshCw size={18} />

      </div>

      <div>

        <h4>Realtime sync</h4>

        <p>Google Sheet updates every 2 minutes</p>

      </div>

    </div>

    <div className="kl-card">

      <div className="kl-card-icon" aria-hidden="true">

        <MessageCircle size={18} />

      </div>

      <div>

        <h4>One-tap WhatsApp DMs</h4>

        <p>Templates for approved, rejected and pending</p>

      </div>

    </div>

    <div className="kl-card">

      <div className="kl-card-icon" aria-hidden="true">

        <BarChart3 size={18} />

      </div>

      <div>

        <h4>Ward-wise tracking</h4>

        <p>Pending and approved counts per ward</p>

      </div>

    </div>

  </>

));

MarqueeCards.displayName = 'MarqueeCards';



export default function Home() {

  const prefersReducedMotion = useReducedMotion();

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [sessionToken, setSessionToken] = useState<string | null>(null);

  const [passkey, setPasskey] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const [infoModal, setInfoModal] = useState<null | 'terms' | 'privacy' | 'support'>(null);

  const [isTabHidden, setIsTabHidden] = useState(false);

  const [currentYear, setCurrentYear] = useState(2026);



  useModalLock(!!infoModal);

  useHistoryModal(!!infoModal, () => setInfoModal(null));



  useEffect(() => {

    setCurrentYear(new Date().getFullYear());



    try {

      const savedToken = sessionStorage.getItem('aimim_exec_token');

      if (savedToken) {

        setSessionToken(savedToken);

        setIsAuthenticated(true);

      }

    } catch {

      console.warn('Storage access blocked');

    }

    setIsCheckingSession(false);



    const handleVis = () => setIsTabHidden(document.hidden);

    document.addEventListener('visibilitychange', handleVis);

    return () => document.removeEventListener('visibilitychange', handleVis);

  }, []);



  const handleLogin = async (e: React.FormEvent) => {

    e.preventDefault();

    setError('');

    const cleanKey = passkey.trim();

    if (!cleanKey) {

      setError('Please enter your authorized passkey');

      return;

    }

    if (isSubmitting) return;

    setIsSubmitting(true);



    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;

    const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;



    try {

      const res = await fetch(`${API_SCRIPT_URL}?key=${encodeURIComponent(cleanKey)}`, {

        redirect: 'follow',

        ...(controller ? { signal: controller.signal } : {}),

      });

      const text = await res.text();

      try {

        const json = JSON.parse(text);

        if (Array.isArray(json) || json?.status === 'success' || Array.isArray(json?.data)) {

          try {

            sessionStorage.setItem('aimim_exec_token', cleanKey);

          } catch {}

          setSessionToken(cleanKey);

          setIsAuthenticated(true);

        } else {

          setError('Invalid executive passkey. Please try again.');

        }

      } catch {

        setError('Server returned invalid format.');

      }

    } catch (err: any) {

      if (err?.name === 'AbortError') setError('Connection timed out. Check your network.');

      else setError('Connection failed.');

    } finally {

      if (timeoutId) clearTimeout(timeoutId);

      setIsSubmitting(false);

    }

  };



  const handleLogout = () => {

    try {

      sessionStorage.removeItem('aimim_exec_token');

    } catch {}

    setSessionToken(null);

    setIsAuthenticated(false);

    setPasskey('');

  };



  if (isCheckingSession) {

    return (

      <div

        style={{

          minHeight: '100dvh',

          display: 'flex',

          alignItems: 'center',

          justifyContent: 'center',

          background: '#e9efec',

        }}

      >

        <Loader2 style={{ width: 36, height: 36, color: '#0f7a56' }} className="animate-spin" />

      </div>

    );

  }



  if (isAuthenticated && sessionToken) {

    return (

      <LazyMotion features={domAnimation}>

        <Dashboard sessionToken={sessionToken} onLogout={handleLogout} />

      </LazyMotion>

    );

  }



  const enterAnim = (delay: number, yOffset = 14) =>

    prefersReducedMotion

      ? {}

      : {

          initial: { opacity: 0, y: yOffset },

          animate: { opacity: 1, y: 0 },

          transition: { duration: 0.55, delay, ease: EASE_OUT_EXPO },

        };



  return (

    <LazyMotion features={domAnimation}>

      <div className={`kl-shell ${isTabHidden ? 'is-paused' : ''}`}>

        {/* LEFT / TOP PANEL */}

        <div className="kl-brand kl-brand-top">

          <div className="kl-bg-img" />

          <div className="kl-bg-overlay" />

          <div className="kl-light-layer">

            <div className="kl-light-warm" />

          </div>



          <div className="kl-brand-content">

            <m.div className="kl-brand-logo" {...enterAnim(0.05, 10)}>

              <div className="kl-brand-mark">

                <img src="/images.jpg" alt="Logo" decoding="async" width={36} height={36} />

              </div>

              <div className="kl-brand-text">

                Bandlaguda Jagir<span>Under Shaik Rafeeq Sahab</span>

              </div>

            </m.div>



            <div>

              <m.h2 className="kl-hero-h2" {...enterAnim(0.12, 16)}>

                Secure Portal.

                <br />

                Realtime Updates.

              </m.h2>

              <m.p className="kl-paragraph" {...enterAnim(0.2, 12)}>

                Access the Voter ID administration dashboard. Designed to process applications swiftly and keep the

                constituency connected.

              </m.p>

            </div>



            <m.div className="kl-mobile-hide" style={{ marginTop: 'auto' }} {...enterAnim(0.28, 12)}>

              <div className="kl-marquee-wrap">

                <div className="kl-marquee" aria-hidden="true">

                  <MarqueeCards />

                  <MarqueeCards />

                </div>

              </div>

              <div className="kl-footer-block">

                <span className="kl-maintained">Maintained by Tafeem</span>

                <span>&copy; {currentYear} AIMIM Bandlaguda Jagir.</span>

              </div>

            </m.div>

          </div>

        </div>



        {/* RIGHT / MIDDLE FORM */}

        <div className="kl-auth">

          <div className="absolute inset-0 rounded-[inherit] pointer-events-none p-[1.5px] kl-desktop-hide lg-surface-rim" />



          <m.div className="kl-form-center relative z-10" {...enterAnim(0.15, 18)}>

            <h1 className="kl-title">Welcome to Team Portal</h1>

            <p className="kl-sub">Enter your executive passkey to carry on.</p>



            <form onSubmit={handleLogin}>

              <label className="kl-label" htmlFor="passkey-input">

                Executive Passkey

              </label>

              <div className="kl-input-wrap">

                <KeyRound className="kl-input-icon" size={20} />

                <input

                  id="passkey-input"

                  className="kl-input"

                  type={showPassword ? 'text' : 'password'}

                  placeholder="Enter authorized passkey"

                  value={passkey}

                  onChange={(e) => {

                    setPasskey(e.target.value);

                    setError('');

                  }}

                  required

                  autoComplete="current-password"

                  autoCapitalize="off"

                  autoCorrect="off"

                  spellCheck={false}

                  enterKeyHint="go"

                />

                <button

                  className="kl-eye-btn"

                  type="button"

                  onClick={() => setShowPassword(!showPassword)}

                  aria-label={showPassword ? 'Hide password' : 'Show password'}

                >

                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}

                </button>

              </div>



              {error && (

                <div className="kl-error" role="alert">

                  <AlertCircle size={16} /> {error}

                </div>

              )}



              <button className="kl-btn-submit" type="submit" disabled={isSubmitting}>

                {isSubmitting ? (

                  <Loader2 className="kl-spin" size={20} />

                ) : (

                  <>

                    Access Portal <ArrowRight size={20} strokeWidth={2.5} />

                  </>

                )}

              </button>

            </form>

          </m.div>



          <div className="kl-auth-footer relative z-10">

            <button type="button" onClick={() => setInfoModal('terms')}>

              Terms

            </button>

            <button type="button" onClick={() => setInfoModal('privacy')}>

              Privacy

            </button>

            <button type="button" onClick={() => setInfoModal('support')}>

              Support

            </button>

          </div>

        </div>

      </div>



      <AnimatePresence>

        {infoModal && (

          <m.div

            className="kl-modal-back"

            variants={backdropVariants}

            initial="hidden"

            animate="visible"

            exit="exit"

            onClick={() => setInfoModal(null)}

            role="dialog"

            aria-modal="true"

            aria-label={INFO_CONTENT[infoModal].title}

          >

            <m.div

              className="kl-modal"

              variants={modalVariants}

              initial="hidden"

              animate="visible"

              exit="exit"

              onClick={(e) => e.stopPropagation()}

            >

              <div className="kl-modal__header">

                <h2 className="kl-modal__title">{INFO_CONTENT[infoModal].title}</h2>

                <button

                  type="button"

                  className="kl-modal__close"

                  onClick={() => setInfoModal(null)}

                  aria-label="Close modal"

                >

                  <X size={20} />

                </button>

              </div>



              <div className="kl-modal__body">

                {infoModal === 'support' && (

                  <>

                    <p className="kl-modal__intro">{INFO_CONTENT.support.intro}</p>

                    <div className="kl-contact-card">

                      <p>

                        <strong>Name:</strong> {INFO_CONTENT.support.contact.name}

                      </p>

                      <p>

                        <strong>Phone:</strong> {INFO_CONTENT.support.contact.phone}

                      </p>

                      <p>

                        <strong>Email:</strong> {INFO_CONTENT.support.contact.email}

                      </p>

                    </div>

                    <a

                      href={`tel:+91${INFO_CONTENT.support.contact.phone}`}

                      className="kl-modal__btn kl-modal__btn-secondary"

                    >

                      <Phone size={18} /> Call Tafeem

                    </a>

                    <a

                      href={INFO_CONTENT.support.waLink}

                      target="_blank"

                      rel="noopener noreferrer"

                      className="kl-modal__btn kl-modal__btn-primary"

                    >

                      <MessageCircle size={18} /> WhatsApp

                    </a>

                    <a

                      href={`mailto:${INFO_CONTENT.support.contact.email}?subject=Team%20Portal%20Support`}

                      className="kl-modal__btn kl-modal__btn-secondary"

                    >

                      <Mail size={18} /> Email

                    </a>

                    <p className="kl-modal__muted">{INFO_CONTENT.support.note}</p>

                  </>

                )}



                {(infoModal === 'terms' || infoModal === 'privacy') && (

                  <>

                    <p className="kl-modal__intro">{INFO_CONTENT[infoModal].intro}</p>

                    {INFO_CONTENT[infoModal].sections?.map((sec, idx) => (

                      <div key={idx} className="kl-modal__section">

                        <h4>{sec.h}</h4>

                        <p>{sec.p}</p>

                      </div>

                    ))}

                    <p className="kl-modal__muted">

                      Last updated: {INFO_CONTENT[infoModal].lastUpdated}

                      <br />

                      <button

                        type="button"

                        className="kl-modal__link"

                        onClick={() => setInfoModal('support')}

                      >

                        Need help? Contact support

                      </button>

                    </p>

                  </>

                )}

              </div>

            </m.div>

          </m.div>

        )}

      </AnimatePresence>

    </LazyMotion>

  );

} 