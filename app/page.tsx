// app/page.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Dashboard from '@/components/Dashboard';
import { KeyRound, ArrowRight, AlertCircle, Eye, EyeOff, Loader2, RefreshCw, MessageCircle, BarChart3, Phone, Mail, X } from 'lucide-react';
import { LiquidGlassDefs } from '@/components/LiquidGlass';
import { INFO_CONTENT } from '@/lib/utils';
import { useModalLock, useHistoryModal } from '@/lib/hooks';

const API_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [passkey, setPasskey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [infoModal, setInfoModal] = useState<null | 'terms' | 'privacy' | 'support'>(null);
  const [isTabHidden, setIsTabHidden] = useState(false);
  
  // Hydration safety: compute year on client to avoid SSR mismatch
  const [currentYear, setCurrentYear] = useState(2026);
  const containerRef = useRef<HTMLDivElement>(null);

  // Apply iOS-safe body scroll lock and Android back-button interception
  useModalLock(!!infoModal);
  useHistoryModal(!!infoModal, () => setInfoModal(null));

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    
    // Tier 2 Chromium detection for Liquid Glass Refraction
    if (typeof window !== 'undefined' && /Chrome\/|Edg\//.test(navigator.userAgent) && !/Mobile Safari/.test(navigator.userAgent)) {
      if (CSS.supports('backdrop-filter', 'url(#a)')) {
        document.documentElement.classList.add('is-chromium');
      }
    }

    try {
      const savedToken = sessionStorage.getItem('aimim_exec_token');
      if (savedToken) { 
        setSessionToken(savedToken); 
        setIsAuthenticated(true); 
      }
    } catch (e) {
      // Safari private mode / blocked storage fallback
      console.warn("Storage access blocked");
    }
    setIsCheckingSession(false);

    // Battery saver: pause heavy animations when tab is not visible
    const handleVis = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVis);
    return () => document.removeEventListener('visibilitychange', handleVis);
  }, []);

  useEffect(() => {
    if (isCheckingSession || isAuthenticated) return;
    const root = document.documentElement;
    root.classList.add('is-entering');
    const failsafe = setTimeout(() => root.classList.remove('is-entering'), 3000);

    const startAnimations = () => {
      clearTimeout(failsafe);
      const c = containerRef.current;
      if (!c) { root.classList.remove('is-entering'); return; }
      
      const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
      if (mq.matches || typeof Element.prototype.animate !== 'function') { 
        root.classList.remove('is-entering'); 
        return; 
      }

      try {
        const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
        const qAll = (s: string) => Array.from(c.querySelectorAll(s)) as HTMLElement[];
        const q = (s: string) => c.querySelector(s) as HTMLElement | null;
        const supportsClipPath = CSS.supports && CSS.supports('clip-path', 'inset(0)');

        try { q('.kl-bg-img')?.animate([{ transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 2500, easing: 'ease-out', fill: 'both' }); } catch(e){}
        
        try {
          const logoAnim = supportsClipPath 
            ? [{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(10px)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }]
            : [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }];
          q('.kl-brand-logo')?.animate(logoAnim, { duration: 800, easing: ease, fill: 'both' });
        } catch(e){}
        
        qAll('.kl-line-in').forEach((el, i) => {
          try {
            el.animate([
              { transform: 'translateY(110%) rotate(2deg)' }, 
              { transform: 'none' }
            ], { duration: 800, delay: 150 + (i * 100), easing: ease, fill: 'both' });
          } catch(e){}
        });

        try { q('.kl-paragraph')?.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 350, easing: ease, fill: 'both' }); } catch(e){}
        try { q('.kl-marquee-wrap')?.animate([{ opacity: 0, transform: 'translateY(15px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 500, easing: ease, fill: 'both' }); } catch(e){}
        try { q('.kl-footer-block')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1000, delay: 700, easing: ease, fill: 'both' }); } catch(e){}
        try { q('.kl-form-center')?.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 250, easing: ease, fill: 'both' }); } catch(e){}
      } catch (e) {
        // Broad catch to prevent layout hanging on animation crash
      }

      root.classList.remove('is-entering');
    };
    
    if (typeof window !== 'undefined' && window.requestAnimationFrame) {
      window.requestAnimationFrame(startAnimations);
    } else {
      startAnimations();
    }
    
    return () => { clearTimeout(failsafe); root.classList.remove('is-entering'); };
  }, [isCheckingSession, isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setError('');
    const cleanKey = passkey.trim();
    if (!cleanKey) { setError('Please enter your authorized passkey'); return; }
    if (isSubmitting) return; // Prevent double submit
    setIsSubmitting(true);

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;

    try {
      // TODO: If Google Apps Script is updated with a doPost() handler, switch this to:
      // fetch(API_SCRIPT_URL, { method: 'POST', body: JSON.stringify({ action: 'LOGIN', key: cleanKey }) })
      // to avoid passing the key in the URL query string.
      const res = await fetch(`${API_SCRIPT_URL}?key=${encodeURIComponent(cleanKey)}`, { 
        redirect: 'follow',
        ...(controller ? { signal: controller.signal } : {})
      });
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        if (Array.isArray(json) || json?.status === 'success' || Array.isArray(json?.data)) {
          try { sessionStorage.setItem('aimim_exec_token', cleanKey); } catch(e){}
          
          // Add a tiny delay to allow the morphing success animation before unmounting
          setTimeout(() => {
            setSessionToken(cleanKey); 
            setIsAuthenticated(true);
          }, 300);
        } else { 
          setError('Invalid executive passkey. Please try again.'); 
        }
      } catch (err) { 
        setError('Server returned invalid format.'); 
      }
    } catch (err: any) { 
      if (err.name === 'AbortError') setError('Connection timed out. Check your network.');
      else setError('Connection failed.'); 
    } finally { 
      if (timeoutId) clearTimeout(timeoutId);
      setIsSubmitting(false); 
    }
  };

  const handleLogout = () => { 
    try { sessionStorage.removeItem('aimim_exec_token'); } catch(e){}
    setSessionToken(null); 
    setIsAuthenticated(false); 
    setPasskey(''); 
  };

  if (isCheckingSession) {
    return (
      <div style={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#e9efec' }}>
        <Loader2 style={{ width: 36, height: 36, color: '#0f7a56', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  if (isAuthenticated && sessionToken) {
    return <Dashboard sessionToken={sessionToken} onLogout={handleLogout} />;
  }

  const MarqueeCards = () => (
    <>
      <div className="kl-card">
        <div className="kl-card-icon" aria-hidden="true"><RefreshCw size={18} /></div>
        <div>
          <h4>Realtime sync</h4>
          <p>Google Sheet updates every 2 minutes</p>
        </div>
      </div>
      <div className="kl-card">
        <div className="kl-card-icon" aria-hidden="true"><MessageCircle size={18} /></div>
        <div>
          <h4>One-tap WhatsApp DMs</h4>
          <p>Templates for approved, rejected and pending</p>
        </div>
      </div>
      <div className="kl-card">
        <div className="kl-card-icon" aria-hidden="true"><BarChart3 size={18} /></div>
        <div>
          <h4>Ward-wise tracking</h4>
          <p>Pending and approved counts per ward</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      <LiquidGlassDefs />
      <style dangerouslySetInnerHTML={{ __html: `
        .kl-shell * { box-sizing: border-box; -webkit-box-sizing: border-box; }
        .kl-shell {
          --u: 1vh;
          
          /* Desktop Tokens */
          --ink: #030712;
          --muted: #4a4d54;
          --icon: #4e5157;
          --line: #e5e5e5;
          --paper: #ffffff;
          --on-ink: #f9fafb;
          
          font-family: var(--font-inter), system-ui, -apple-system, sans-serif;
          display: flex;
          min-height: 100vh;
          min-height: -webkit-fill-available;
          overflow-x: hidden;
          background: var(--paper);
          color: var(--ink);
          -webkit-text-size-adjust: 100%;
        }

        @supports (height: 100dvh) { .kl-shell { min-height: 100dvh; --u: 1dvh; } }

        /* Battery Saver: Pause infinite animations when hidden */
        .kl-shell.is-paused .kl-marquee,
        .kl-shell.is-paused .kl-light-warm,
        .kl-shell.is-paused .kl-light-cool {
          animation-play-state: paused !important;
          -webkit-animation-play-state: paused !important;
        }

        .kl-brand {
          position: relative;
          background: #0b0a1f; 
          color: #fff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 100vh;
          min-width: 0;
        }

        .kl-bg-img {
          position: absolute;
          top: -5%; right: -5%; bottom: -5%; left: -5%;
          /* Added CSS gradient fallback to prevent white flash before image loads */
          background: linear-gradient(180deg, rgba(3,7,18,0.8), rgba(11,71,51,0.6)), url('https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/d889cba6-535c-450f-9b74-7270c0e01e9a.webp') center/cover no-repeat;
          opacity: 0.45;
          z-index: 0;
        }
        
        .kl-bg-overlay {
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          background: linear-gradient(to bottom, rgba(3,7,18,0.55) 0%, rgba(3,7,18,0.25) 45%, rgba(3,7,18,0.55) 100%);
          z-index: 1;
          pointer-events: none;
        }

        .kl-light-layer {
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          z-index: 1;
          pointer-events: none;
          overflow: hidden;
          mix-blend-mode: screen;
        }
        .kl-light { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; -webkit-transform: translateZ(0); }
        .kl-light-warm {
          width: 50vw; height: 50vw; background: rgba(245, 158, 11, 0.4); top: -10vw; left: -10vw;
          animation: kl-bloom 5.5s alternate infinite ease-in-out;
        }
        .kl-light-cool {
          width: 60vw; height: 60vw; background: rgba(14, 165, 233, 0.3); bottom: -15vw; right: -15vw;
          animation: kl-drift 9s alternate infinite ease-in-out;
        }

        @keyframes kl-bloom { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.15); opacity: 0.9; } }
        @keyframes kl-drift { 0% { transform: translate(0, 0); } 100% { transform: translate(-4vw, -4vw); } }

        .kl-brand-content { position: relative; z-index: 2; display: flex; flex-direction: column; height: 100%; padding: 48px; }

        .kl-brand-logo { display: flex; align-items: center; gap: 12px; margin-bottom: 48px; }
        .kl-brand-mark { width: 40px; height: 40px; border-radius: 12px; background: #fff; padding: 2px; overflow: hidden; flex-shrink: 0; }
        .kl-brand-mark img { width: 100%; height: 100%; object-fit: cover; border-radius: 10px; }
        
        .kl-shell .kl-brand-text { display: flex; flex-direction: column; color: #ffffff !important; font-weight: 600; font-size: 18px; line-height: 1.2; letter-spacing: -0.01em; }
        .kl-shell .kl-brand-text span { color: rgba(255, 255, 255, 0.80) !important; font-weight: 400; font-size: 12px; line-height: 1.4; }

        .kl-shell .kl-hero-h2 { color: #ffffff !important; font-weight: 600; letter-spacing: -0.034em; text-shadow: 0 2px 16px rgba(0,0,0,0.45); font-size: clamp(36px, 4vw, 52px); line-height: 1.05; margin: 0 0 20px; }
        
        .kl-line-mask { display: inline-flex; overflow: hidden; vertical-align: top; }
        .kl-line-in { display: inline-block; transform: translateY(110%); }
        
        .kl-shell .kl-paragraph { color: rgba(255, 255, 255, 0.88) !important; font-weight: 400; text-shadow: 0 1px 10px rgba(0,0,0,0.5); font-size: 16px; line-height: 1.6; max-width: 440px; margin: 0; }

        .kl-marquee-wrap { margin-top: auto; overflow: hidden; width: 100%; mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent); -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent); }
        .kl-marquee { display: flex; gap: 20px; width: max-content; animation: kl-scroll 42s linear infinite; padding: 20px 0 40px; will-change: transform; backface-visibility: hidden; }
        @media (hover: hover) { .kl-marquee:hover { animation-play-state: paused; } }
        @keyframes kl-scroll { to { transform: translate3d(calc(-50% - 10px), 0, 0); } }

        .kl-card { background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 16px; padding: 20px; width: 320px; display: flex; align-items: flex-start; gap: 16px; }
        .kl-card-icon { width: 40px; height: 40px; border-radius: 50%; background: rgba(255, 255, 255, 0.15); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #fff; }
        .kl-shell .kl-card h4 { color: #ffffff !important; font-weight: 600; margin: 0 0 4px; font-size: 15px; }
        .kl-shell .kl-card p { color: rgba(255, 255, 255, 0.82) !important; font-weight: 400; margin: 0; font-size: 13px; }

        .kl-footer-block { border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 24px; display: flex; align-items: center; justify-content: space-between; font-size: 13px; flex-wrap: wrap; }
        .kl-shell .kl-footer-block, .kl-shell .kl-footer-block span { color: rgba(255, 255, 255, 0.85) !important; font-weight: 400; }
        .kl-shell .kl-maintained { color: rgba(255, 255, 255, 0.85) !important; font-weight: 600; }

        .kl-auth { background: #ffffff; display: flex; flex-direction: column; justify-content: center; align-items: center; position: relative; padding: 48px; min-height: 100vh; flex: 1; }
        .kl-form-center { width: 100%; max-width: 400px; margin: auto; }

        .kl-shell .kl-title { color: #030712; font-weight: 600; letter-spacing: -0.022em; font-size: 28px; line-height: 1.2; margin: 0 0 8px; }
        .kl-shell .kl-sub { color: #4a4d54; font-weight: 400; font-size: 15px; margin: 0 0 32px; }
        .kl-shell .kl-label { color: #4a4d54; font-weight: 500; display: block; font-size: 14px; margin-bottom: 8px; }
        
        .kl-input-wrap { position: relative; width: 100%; margin-bottom: 16px; }
        .kl-input-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: #9ca3af; pointer-events: none; }
        
        .kl-shell .kl-input {
          color: #030712; font-weight: 500; width: 100%; height: 52px; padding: 0 48px; background: #ffffff;
          border: 1px solid #d1d5db; border-radius: 12px; font-size: 16px; outline: none; transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05); appearance: none;
        }
        .kl-shell .kl-input::placeholder { color: #6b7280; font-weight: 400; opacity: 1; }
        .kl-shell .kl-input:focus { border-color: #000; box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1); }
        
        .kl-eye-btn { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); width: 36px; height: 36px; border: 0; background: transparent; color: #9ca3af; display: flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 8px; }
        @media (hover: hover) { .kl-eye-btn:hover { color: #4b5563; background: #f3f4f6; } }

        .kl-error { display: flex; align-items: center; gap: 6px; color: #ef4444; font-size: 13px; font-weight: 600; margin-top: -8px; margin-bottom: 16px; }

        .kl-btn-submit {
          width: 100%; height: 52px; border-radius: 12px; background: #000000; color: #ffffff; font-size: 16px; font-weight: 700; border: 0; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; transition: all 0.2s ease; margin-top: 8px;
        }
        @media (hover: hover) { .kl-btn-submit:hover:not([disabled]) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.15); } }
        .kl-btn-submit:active:not([disabled]) { transform: scale(0.98); }
        .kl-btn-submit[disabled] { opacity: 0.7; cursor: not-allowed; }
        
        .kl-spin { animation: spin 1s linear infinite; }

        .kl-auth-footer { position: absolute; bottom: 48px; left: 48px; right: 48px; display: flex; justify-content: center; flex-wrap: wrap; gap: 24px; }
        .kl-shell .kl-auth-footer button { background: none; border: none; padding: 0; cursor: pointer; color: #4a4d54; font-weight: 400; font-size: 13px; transition: color 0.2s; }
        @media (hover: hover) { .kl-shell .kl-auth-footer button:hover { color: #111827; } }

        /* MODAL STYLES */
        .kl-modal-back { position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 16px; opacity: 0; animation: kl-fade 0.2s forwards; }
        .kl-modal { background: #ffffff; width: 100%; max-width: 520px; border-radius: 28px; max-height: 85vh; display: flex; flex-direction: column; overflow: hidden; position: relative; transform: scale(0.95); animation: kl-pop 0.2s forwards; }
        
        .kl-modal__header { padding: 24px 24px 16px; border-bottom: 1px solid #e5e7eb; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
        .kl-modal__title { color: #030712 !important; font-weight: 600 !important; font-size: 24px !important; letter-spacing: -0.02em !important; margin: 0; }
        .kl-modal__close { width: 36px; height: 36px; border-radius: 50%; border: 0; background: #f3f4f6; color: #4b5563; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s, color 0.2s; }
        @media (hover: hover) { .kl-modal__close:hover { background: #e5e7eb; color: #111827; } }
        
        .kl-modal__body { padding: 24px; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
        .kl-modal__body p, .kl-modal__intro { color: #374151 !important; font-weight: 400 !important; font-size: 15px !important; line-height: 1.6 !important; margin: 0 0 16px; }
        .kl-modal__body h4 { color: #030712 !important; font-weight: 600 !important; font-size: 15px !important; margin: 0 0 4px; }
        .kl-modal__section { margin-bottom: 24px; }
        .kl-modal__btn { width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px; height: 52px; border-radius: 12px; font-size: 16px !important; font-weight: 600 !important; text-decoration: none !important; margin-bottom: 12px; transition: all 0.2s; }
        @media (hover: hover) { .kl-modal__btn:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); } }
        .kl-modal__btn:active { transform: scale(0.98); }
        .kl-modal__btn-primary { background: #000000; color: #ffffff !important; }
        .kl-modal__btn-secondary { background: #ffffff; color: #111827 !important; border: 1px solid #d1d5db; box-shadow: 0 1px 2px rgba(0,0,0,0.05); }
        
        .kl-modal__muted { color: #6b7280 !important; font-size: 13px !important; font-weight: 400 !important; line-height: 1.5 !important; margin-top: 16px; margin-bottom: 0; }
        .kl-modal__link { color: #000000 !important; font-weight: 600 !important; text-decoration: underline !important; cursor: pointer; background: transparent; border: none; padding: 0; font-size: 13px !important; }
        .kl-contact-card { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 16px; padding: 16px; margin-bottom: 24px; }
        .kl-contact-card p { margin: 0 0 6px !important; }
        .kl-contact-card p:last-child { margin: 0 !important; }
        
        @keyframes kl-fade { to { opacity: 1; } }
        @keyframes kl-pop { to { transform: scale(1); } }
        @keyframes kl-slide-up { to { transform: translateY(0); } }

        /* DESKTOP KEYFRAMES */
        @media (min-width: 740px) {
          .kl-brand { width: 41%; border-right: 1px solid var(--line); }
          .kl-desktop-hide { display: none !important; }
          .kl-card { background: rgba(8,12,28,0.62) !important; border: 1px solid rgba(255,255,255,0.14) !important; backdrop-filter: blur(14px) saturate(1) !important; }
          .kl-shell .kl-card h4 { color: #ffffff !important; }
          .kl-shell .kl-card p { color: rgba(255,255,255,0.86) !important; }
          .kl-card-icon { background: rgba(255,255,255,0.14) !important; color: #ffffff !important; }
          .kl-btn-submit { background: var(--ink); color: var(--on-ink) !important; }
        }

        /* MOBILE LIQUID GLASS UPGRADE */
        @media (max-width: 739.98px) {
          .kl-shell { flex-direction: column; height: auto; background: #e9efec; } 
          .kl-brand-top { background: transparent !important; min-height: 340px; padding: 32px 24px; background-image: radial-gradient(circle at 10% 20%, rgba(15,122,86,0.18), transparent 45%), radial-gradient(circle at 90% 40%, rgba(11,71,51,0.10), transparent 50%), radial-gradient(circle at 50% 90%, rgba(23,165,116,0.12), transparent 55%) !important; }
          .kl-bg-img, .kl-bg-overlay, .kl-light-layer { display: none !important; }
          .kl-brand-content { padding: 0; z-index: 10; }
          
          .kl-shell .kl-brand-text { color: #0b1f17 !important; }
          .kl-shell .kl-brand-text span { color: #4b5563 !important; }
          .kl-shell .kl-hero-h2 { color: #0b1f17 !important; text-shadow: none; font-size: clamp(34px, 10vw, 42px); }
          .kl-shell .kl-paragraph { color: #4b5563 !important; text-shadow: none; font-weight: 500; }

          .kl-auth { padding: 40px 24px 60px; flex: none; border-radius: 40px 40px 0 0; margin-top: -20px; z-index: 20; min-height: auto; background: color-mix(in srgb, #fff 34%, transparent); -webkit-backdrop-filter: blur(14px) saturate(190%) brightness(1.05); backdrop-filter: blur(14px) saturate(190%) brightness(1.05); box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(255,255,255,0.3), 0 -10px 30px rgba(15,23,42,0.10); border-top: 1px solid rgba(255,255,255,0.6); }
          
          .lg-surface-rim { background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.3) 20%, transparent 40%); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
          .kl-shell .kl-input { background: rgba(255,255,255,0.65) !important; border: 1px solid rgba(255,255,255,0.4) !important; box-shadow: inset 0 1px 1px rgba(255,255,255,0.9), 0 1px 2px rgba(15,23,42,0.03) !important; }
          .kl-shell .kl-input:focus { background: #fff !important; border-color: #0f7a56 !important; box-shadow: 0 0 0 2px rgba(15,122,86,0.2) !important; }
          .kl-btn-submit { background: #0f7a56; border-color: #0b6043; box-shadow: 0 4px 12px rgba(15,122,86,0.2); }
          .kl-auth-footer { position: static; margin-top: 32px; gap: 16px; }
          .kl-brand-bottom, .kl-mobile-hide { display: none !important; }

          .kl-modal-back { align-items: flex-end; padding: 0; }
          .kl-modal { max-width: 100%; border-radius: 28px 28px 0 0; transform: translateY(100%); animation: kl-slide-up 0.2s forwards; padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px)); }
        }
      `}} />

      <div className={`kl-shell ${isTabHidden ? 'is-paused' : ''}`} ref={containerRef}>
        
        {/* LEFT / TOP PANEL */}
        <div className="kl-brand kl-brand-top">
          <div className="kl-bg-img" />
          <div className="kl-bg-overlay" />
          <div className="kl-light-layer">
            <div className="kl-light kl-light-warm" />
            <div className="kl-light kl-light-cool" />
          </div>
          
          <div className="kl-brand-content">
            <div className="kl-brand-logo">
              <div className="kl-brand-mark"><img src="/images.jpg" alt="Logo" decoding="async" width={36} height={36} /></div>
              <div className="kl-brand-text">Bandlaguda Jagir<span>Under Shaik Rafeeq Sahab</span></div>
            </div>

            <div>
              <h2 className="kl-hero-h2">
                <span className="kl-line-mask"><span className="kl-line-in">Secure Portal.</span></span><br/>
                <span className="kl-line-mask"><span className="kl-line-in">Realtime Updates.</span></span>
              </h2>
              <p className="kl-paragraph">Access the Voter ID administration dashboard. Designed to process applications swiftly and keep the constituency connected.</p>
            </div>

            <div className="kl-mobile-hide" style={{ marginTop: 'auto' }}>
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
            </div>
          </div>
        </div>

        {/* RIGHT / MIDDLE FORM */}
        <div className="kl-auth">
          <div className="absolute inset-0 rounded-[inherit] pointer-events-none p-[1.5px] kl-desktop-hide lg-surface-rim" />

          <div className="kl-form-center relative z-10">
            <h1 className="kl-title">Welcome to Team Portal</h1>
            <p className="kl-sub">Enter your executive passkey to carry on.</p>

            <form onSubmit={handleLogin}>
              <label className="kl-label" htmlFor="passkey-input">Executive Passkey</label>
              <div className="kl-input-wrap">
                <KeyRound className="kl-input-icon" size={20} />
                <input 
                  id="passkey-input"
                  className="kl-input" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter authorized passkey" 
                  value={passkey} 
                  onChange={(e) => { setPasskey(e.target.value); setError(''); }} 
                  required
                  autoComplete="current-password"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                />
                <button className="kl-eye-btn" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              
              {error && <div className="kl-error" role="alert"><AlertCircle size={16} /> {error}</div>}
              
              <button className="kl-btn-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="kl-spin" size={20} /> : <>Access Portal <ArrowRight size={20} strokeWidth={2.5} /></>}
              </button>
            </form>
          </div>

          <div className="kl-auth-footer relative z-10">
            <button type="button" onClick={() => setInfoModal('terms')}>Terms</button>
            <button type="button" onClick={() => setInfoModal('privacy')}>Privacy</button>
            <button type="button" onClick={() => setInfoModal('support')}>Support</button>
          </div>
        </div>
      </div>

      {infoModal && (
        <div className="kl-modal-back" onClick={() => setInfoModal(null)} role="dialog" aria-modal="true" aria-label={INFO_CONTENT[infoModal].title}>
          <div className="kl-modal" onClick={e => e.stopPropagation()}>
            <div className="kl-modal__header">
              <h2 className="kl-modal__title">{INFO_CONTENT[infoModal].title}</h2>
              <button type="button" className="kl-modal__close" onClick={() => setInfoModal(null)} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>
            
            <div className="kl-modal__body">
              {infoModal === 'support' && (
                <>
                  <p className="kl-modal__intro">{INFO_CONTENT.support.intro}</p>
                  <div className="kl-contact-card">
                    <p><strong>Name:</strong> {INFO_CONTENT.support.contact.name}</p>
                    <p><strong>Phone:</strong> {INFO_CONTENT.support.contact.phone}</p>
                    <p><strong>Email:</strong> {INFO_CONTENT.support.contact.email}</p>
                  </div>
                  <a href={`tel:+91${INFO_CONTENT.support.contact.phone}`} className="kl-modal__btn kl-modal__btn-secondary"><Phone size={18} /> Call Tafeem</a>
                  <a href={INFO_CONTENT.support.waLink} target="_blank" rel="noopener noreferrer" className="kl-modal__btn kl-modal__btn-primary"><MessageCircle size={18} /> WhatsApp</a>
                  <a href={`mailto:${INFO_CONTENT.support.contact.email}?subject=Team%20Portal%20Support`} className="kl-modal__btn kl-modal__btn-secondary"><Mail size={18} /> Email</a>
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
                    Last updated: {INFO_CONTENT[infoModal].lastUpdated}<br/>
                    <button type="button" className="kl-modal__link" onClick={() => setInfoModal('support')}>Need help? Contact support</button>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}