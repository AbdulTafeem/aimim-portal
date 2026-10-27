// app/page.tsx (or simply page.tsx)
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Dashboard from '@/components/Dashboard';
import { KeyRound, ArrowRight, AlertCircle, Eye, EyeOff, Loader2, RefreshCw, MessageCircle, BarChart3, Phone, Mail, X } from 'lucide-react';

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
  
  // Hydration safety: compute year on client to avoid SSR mismatch
  const [currentYear, setCurrentYear] = useState(2026);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    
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
      
      // Safari < 14 fallback for matchMedia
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
    
    // SSR safe requestAnimationFrame
    if (typeof window !== 'undefined' && window.requestAnimationFrame) {
      window.requestAnimationFrame(startAnimations);
    } else {
      startAnimations();
    }
    
    return () => { clearTimeout(failsafe); root.classList.remove('is-entering'); };
  }, [isCheckingSession, isAuthenticated]);

  useEffect(() => {
    let scrollY = 0;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Esc') setInfoModal(null);
    };
    
    if (infoModal) {
      // iOS body scroll lock fallback
      scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
      
      // Focus management
      if (closeBtnRef.current) {
        setTimeout(() => closeBtnRef.current?.focus(), 50);
      }
    } else {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollY);
    }
    
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [infoModal]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setError('');
    const cleanKey = passkey.trim();
    if (!cleanKey) { setError('Please enter your authorized passkey'); return; }
    if (isSubmitting) return; // Prevent double submit
    setIsSubmitting(true);

    // AbortController fallback for old browsers
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;

    try {
      const res = await fetch(`${API_SCRIPT_URL}?key=${encodeURIComponent(cleanKey)}`, { 
        redirect: 'follow',
        ...(controller ? { signal: controller.signal } : {})
      });
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        if (Array.isArray(json) || json?.status === 'success' || Array.isArray(json?.data)) {
          try { sessionStorage.setItem('aimim_exec_token', cleanKey); } catch(e){}
          setSessionToken(cleanKey); 
          setIsAuthenticated(true);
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
      <style dangerouslySetInnerHTML={{ __html: `
        .kl-shell * { box-sizing: border-box; -webkit-box-sizing: border-box; }
        .kl-shell {
          --u: 1vh;
          
          /* Desktop Tokens (Keylight Defaults) */
          --ink: #030712;
          --muted: #4a4d54;
          --icon: #4e5157;
          --line: #e5e5e5;
          --paper: #ffffff;
          --on-ink: #f9fafb;
          --hero-title: #e5e6ee;
          --hero-copy: rgba(255,255,255,0.50);
          --hero-faint: rgba(255,255,255,0.50);
          --hero-rule: rgba(255,255,255,0.22);
          --logo-ink: rgba(199,210,254,0.55);
          --glass-bg: rgba(11,8,19,0.44);
          --glass-border: rgba(255,255,255,0.10);

          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          display: flex;
          min-height: 100vh;
          min-height: -webkit-fill-available;
          overflow-x: hidden;
          background: var(--paper);
          color: var(--ink);
          -webkit-text-size-adjust: 100%;
          text-size-adjust: 100%;
        }

        @supports (height: 100dvh) {
          .kl-shell { min-height: 100dvh; --u: 1dvh; }
        }

        .kl-brand {
          position: relative;
          background: #0b0a1f; /* WebP fallback color */
          color: #fff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 100vh;
          min-width: 0;
        }
        @supports (height: 100dvh) { .kl-brand { min-height: 100dvh; } }

        .kl-bg-img {
          position: absolute;
          top: -5%; right: -5%; bottom: -5%; left: -5%;
          background: url('https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/d889cba6-535c-450f-9b74-7270c0e01e9a.webp') center/cover no-repeat;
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
        .kl-light {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          -webkit-transform: translateZ(0);
        }
        .kl-light-warm {
          width: 50vw; height: 50vw;
          background: rgba(245, 158, 11, 0.4);
          top: -10vw; left: -10vw;
          animation: kl-bloom 5.5s alternate infinite ease-in-out;
          -webkit-animation: kl-bloom 5.5s alternate infinite ease-in-out;
        }
        .kl-light-cool {
          width: 60vw; height: 60vw;
          background: rgba(14, 165, 233, 0.3);
          bottom: -15vw; right: -15vw;
          animation: kl-drift 9s alternate infinite ease-in-out;
          -webkit-animation: kl-drift 9s alternate infinite ease-in-out;
        }

        @keyframes kl-bloom {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.15); opacity: 0.9; }
        }
        @-webkit-keyframes kl-bloom {
          0% { -webkit-transform: scale(1); opacity: 0.5; }
          100% { -webkit-transform: scale(1.15); opacity: 0.9; }
        }
        @keyframes kl-drift {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-4vw, -4vw); }
        }
        @-webkit-keyframes kl-drift {
          0% { -webkit-transform: translate(0, 0); }
          100% { -webkit-transform: translate(-4vw, -4vw); }
        }

        .kl-brand-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 48px;
        }

        .kl-brand-logo {
          display: flex;
          align-items: center;
          margin-bottom: 48px;
        }
        @supports (gap: 12px) { .kl-brand-logo { gap: 12px; } }
        @supports not (gap: 12px) { .kl-brand-logo > *:not(:last-child) { margin-right: 12px; } }
        
        .kl-brand-mark {
          width: 40px; height: 40px;
          border-radius: 12px;
          background: #fff;
          padding: 2px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .kl-brand-mark img {
          width: 100%; height: 100%;
          object-fit: cover;
          border-radius: 10px;
        }
        
        /* Mobile defaults (beat globals.css) */
        .kl-shell .kl-brand-text {
          display: flex;
          flex-direction: column;
          color: #ffffff !important;
          font-weight: 600;
          font-size: 18px;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        .kl-shell .kl-brand-text span {
          color: rgba(255, 255, 255, 0.80) !important;
          font-weight: 400;
          font-size: 12px;
          line-height: 1.4;
          letter-spacing: 0;
        }

        .kl-shell .kl-hero-h2 {
          color: #ffffff !important;
          font-weight: 600;
          letter-spacing: -0.034em;
          text-shadow: 0 2px 16px rgba(0,0,0,0.45);
          font-size: clamp(36px, 4vw, 52px);
          line-height: 1.05;
          margin: 0 0 20px;
        }
        
        .kl-line-mask {
          display: inline-flex;
          overflow: hidden;
          vertical-align: top;
        }
        @supports not (clip-path: inset(0)) { .kl-line-mask { overflow: hidden; } }
        
        .kl-line-in {
          display: inline-block;
          transform: translateY(110%);
          -webkit-transform: translateY(110%);
        }
        
        .kl-shell .kl-paragraph {
          color: rgba(255, 255, 255, 0.88) !important;
          font-weight: 400;
          text-shadow: 0 1px 10px rgba(0,0,0,0.5);
          font-size: 16px;
          line-height: 1.6;
          letter-spacing: 0;
          max-width: 440px;
          margin: 0;
        }

        .kl-marquee-wrap {
          margin-top: auto;
          overflow: hidden;
          width: 100%;
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
        .kl-marquee {
          display: flex;
          width: max-content;
          animation: kl-scroll 42s linear infinite;
          -webkit-animation: kl-scroll 42s linear infinite;
          padding: 20px 0 40px;
          will-change: transform;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        @supports (gap: 20px) { .kl-marquee { gap: 20px; } }
        @supports not (gap: 20px) { .kl-marquee > * { margin-right: 20px; } }

        @media (hover: hover) {
          .kl-marquee:hover { animation-play-state: paused; -webkit-animation-play-state: paused; }
        }
        @keyframes kl-scroll {
          to { transform: translate3d(calc(-50% - 10px), 0, 0); }
        }
        @-webkit-keyframes kl-scroll {
          to { -webkit-transform: translate3d(calc(-50% - 10px), 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .kl-marquee { animation: none; -webkit-animation: none; transform: none; flex-wrap: wrap; width: 100%; }
        }

        .kl-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          padding: 20px;
          width: 320px;
          display: flex;
          align-items: flex-start;
        }
        @supports (gap: 16px) { .kl-card { gap: 16px; } }
        @supports not (gap: 16px) { .kl-card > *:not(:last-child) { margin-right: 16px; } }
        @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .kl-card { background: rgba(11, 8, 19, 0.72); } /* Safari fallback */
        }

        .kl-card-icon {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #fff;
        }
        .kl-shell .kl-card h4 {
          color: #ffffff !important;
          font-weight: 600;
          margin: 0 0 4px;
          font-size: 15px;
          line-height: 1.2;
          letter-spacing: 0;
        }
        .kl-shell .kl-card p {
          color: rgba(255, 255, 255, 0.82) !important;
          font-weight: 400;
          margin: 0;
          font-size: 13px;
          line-height: 1.5;
          letter-spacing: 0;
        }

        .kl-footer-block {
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          padding-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          flex-wrap: wrap;
        }
        .kl-shell .kl-footer-block, 
        .kl-shell .kl-footer-block span {
          color: rgba(255, 255, 255, 0.85) !important;
          font-weight: 400;
          line-height: 1.5;
          letter-spacing: 0;
        }
        .kl-shell .kl-maintained {
          color: rgba(255, 255, 255, 0.85) !important;
          font-weight: 600;
        }

        .kl-auth {
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          padding: 48px;
          min-height: 100vh;
          min-width: 0;
        }
        @supports (height: 100dvh) { .kl-auth { min-height: 100dvh; } }

        .kl-form-center {
          width: 100%;
          max-width: 400px;
          margin: auto;
        }

        /* Right Panel defaults */
        .kl-shell .kl-title {
          color: #030712;
          font-weight: 600;
          letter-spacing: -0.022em;
          font-size: 28px;
          line-height: 1.2;
          margin: 0 0 8px;
        }
        .kl-shell .kl-sub {
          color: #4a4d54;
          font-weight: 400;
          font-size: 15px;
          line-height: 1.5;
          letter-spacing: 0;
          margin: 0 0 32px;
        }

        .kl-shell .kl-label {
          color: #4a4d54;
          font-weight: 500;
          display: block;
          font-size: 14px;
          margin-bottom: 8px;
          line-height: 1.4;
          letter-spacing: 0;
        }
        
        .kl-input-wrap {
          position: relative;
          width: 100%;
          margin-bottom: 16px;
        }
        .kl-input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          -webkit-transform: translateY(-50%);
          color: #9ca3af;
          pointer-events: none;
        }
        
        .kl-shell .kl-input {
          color: #030712;
          font-weight: 500;
          width: 100%;
          height: 52px;
          padding: 0 48px;
          background: #ffffff;
          border: 1px solid #d1d5db;
          border-radius: 12px;
          font-size: 16px; /* Prevents iOS zoom */
          line-height: 1.5;
          letter-spacing: 0;
          outline: none;
          transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
          appearance: none;
          -webkit-appearance: none;
        }
        .kl-shell .kl-input::placeholder { color: #6b7280; font-weight: 400; opacity: 1; }
        .kl-shell .kl-input::-webkit-input-placeholder { color: #6b7280; font-weight: 400; opacity: 1; }
        .kl-shell .kl-input::-moz-placeholder { color: #6b7280; font-weight: 400; opacity: 1; }
        
        .kl-shell .kl-input:focus {
          border-color: #000;
          box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
        }
        /* Safari/Edge native icon hide */
        .kl-shell .kl-input::-ms-reveal, .kl-shell .kl-input::-ms-clear { display: none; }
        .kl-shell .kl-input::-webkit-credentials-auto-fill-button { visibility: hidden; pointer-events: none; position: absolute; right: 0; }
        /* Chrome autofill fix */
        .kl-shell .kl-input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px #ffffff inset;
          -webkit-text-fill-color: #030712;
          caret-color: #030712;
          transition: background-color 9999s ease-out 0s;
        }
        
        .kl-eye-btn {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          -webkit-transform: translateY(-50%);
          width: 36px;
          height: 36px;
          border: 0;
          background: transparent;
          color: #9ca3af;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border-radius: 8px;
          appearance: none;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        @media (hover: hover) {
          .kl-eye-btn:hover { color: #4b5563; background: #f3f4f6; }
        }
        .kl-eye-btn:focus:not(:focus-visible) { outline: none; }

        .kl-error {
          display: flex;
          align-items: center;
          color: #ef4444;
          font-size: 13px;
          font-weight: 600;
          margin-top: -8px;
          margin-bottom: 16px;
        }
        @supports (gap: 6px) { .kl-error { gap: 6px; } }
        @supports not (gap: 6px) { .kl-error > *:first-child { margin-right: 6px; } }

        .kl-btn-submit {
          width: 100%;
          height: 52px;
          border-radius: 12px;
          background: #000000;
          color: #ffffff;
          font-size: 16px;
          font-weight: 700;
          border: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 8px;
          appearance: none;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        @supports (gap: 8px) { .kl-btn-submit { gap: 8px; } }
        @supports not (gap: 8px) { .kl-btn-submit > *:first-child { margin-right: 8px; } }

        @media (hover: hover) {
          .kl-btn-submit:hover:not([disabled]) {
            transform: translateY(-1px);
            -webkit-transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }
        }
        .kl-btn-submit:active:not([disabled]) {
          transform: scale(0.98);
          -webkit-transform: scale(0.98);
        }
        .kl-btn-submit[disabled] {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .kl-btn-submit:focus:not(:focus-visible) { outline: none; }
        
        .kl-spin {
          animation: kl-spin-anim 1s linear infinite;
          -webkit-animation: kl-spin-anim 1s linear infinite;
        }
        @keyframes kl-spin-anim { to { transform: rotate(360deg); } }
        @-webkit-keyframes kl-spin-anim { to { -webkit-transform: rotate(360deg); } }

        .kl-auth-footer {
          position: absolute;
          bottom: 48px;
          left: 48px;
          right: 48px;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
        }
        @supports (gap: 24px) { .kl-auth-footer { gap: 24px; } }
        @supports not (gap: 24px) { .kl-auth-footer > * { margin: 0 12px; } }
        
        .kl-shell .kl-auth-footer button {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          color: #4a4d54;
          font-weight: 400;
          line-height: 1.5;
          letter-spacing: 0;
          font-size: 13px;
          font-family: inherit;
          transition: color 0.2s;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
        }
        @media (hover: hover) { .kl-shell .kl-auth-footer button:hover { color: #111827; } }

        /* MODAL STYLES */
        .kl-modal-back {
          position: fixed;
          top: 0; right: 0; bottom: 0; left: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          opacity: 0;
          animation: kl-fade 0.2s forwards;
          -webkit-animation: kl-fade 0.2s forwards;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }
        .kl-modal {
          background: #ffffff;
          width: 100%;
          max-width: 520px;
          border-radius: 28px;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          position: relative;
          transform: scale(0.95);
          -webkit-transform: scale(0.95);
          animation: kl-pop 0.2s forwards;
          -webkit-animation: kl-pop 0.2s forwards;
          box-sizing: border-box;
        }
        @supports (max-height: 85dvh) { .kl-modal { max-height: 85dvh; } }
        
        .kl-modal__header {
          padding: 24px 24px 16px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
        }
        .kl-modal__title {
          color: #030712 !important;
          font-weight: 600 !important;
          font-size: 24px !important;
          letter-spacing: -0.02em !important;
          margin: 0;
          line-height: 1.2 !important;
        }
        .kl-modal__close {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 0;
          background: #f3f4f6;
          color: #4b5563;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
        }
        @media (hover: hover) { .kl-modal__close:hover { background: #e5e7eb; color: #111827; } }
        
        .kl-modal__body {
          padding: 24px;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }
        .kl-modal__body p,
        .kl-modal__intro {
          color: #374151 !important;
          font-weight: 400 !important;
          font-size: 15px !important;
          line-height: 1.6 !important;
          margin: 0 0 16px;
          letter-spacing: 0 !important;
        }
        .kl-modal__body h4 {
          color: #030712 !important;
          font-weight: 600 !important;
          font-size: 15px !important;
          margin: 0 0 4px;
          line-height: 1.4 !important;
          letter-spacing: 0 !important;
        }
        .kl-modal__section {
          margin-bottom: 24px;
        }
        .kl-modal__btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 52px;
          border-radius: 12px;
          font-size: 16px !important;
          font-weight: 600 !important;
          text-decoration: none !important;
          margin-bottom: 12px;
          transition: all 0.2s;
          -webkit-tap-highlight-color: transparent;
          box-sizing: border-box;
        }
        @supports (gap: 8px) { .kl-modal__btn { gap: 8px; } }
        @supports not (gap: 8px) { .kl-modal__btn > *:first-child { margin-right: 8px; } }
        
        @media (hover: hover) {
          .kl-modal__btn:hover {
            transform: translateY(-1px);
            -webkit-transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
        }
        .kl-modal__btn:active {
          transform: scale(0.98);
          -webkit-transform: scale(0.98);
        }
        .kl-modal__btn-primary {
          background: #000000;
          color: #ffffff !important;
        }
        .kl-modal__btn-secondary {
          background: #ffffff;
          color: #111827 !important;
          border: 1px solid #d1d5db;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }
        @media (hover: hover) { .kl-modal__btn-secondary:hover { background: #f9fafb; } }
        
        .kl-modal__muted {
          color: #6b7280 !important;
          font-size: 13px !important;
          font-weight: 400 !important;
          line-height: 1.5 !important;
          margin-top: 16px;
          margin-bottom: 0;
        }
        .kl-modal__link {
          color: #000000 !important;
          font-weight: 600 !important;
          text-decoration: underline !important;
          cursor: pointer;
          background: transparent;
          border: none;
          padding: 0;
          font-size: 13px !important;
          font-family: inherit;
        }
        .kl-contact-card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 24px;
        }
        .kl-contact-card p { margin: 0 0 6px !important; }
        .kl-contact-card p:last-child { margin: 0 !important; }
        .kl-contact-card strong {
          font-weight: 600 !important;
          color: #030712 !important;
        }
        
        @keyframes kl-fade { to { opacity: 1; } }
        @-webkit-keyframes kl-fade { to { opacity: 1; } }
        @keyframes kl-pop { to { transform: scale(1); } }
        @-webkit-keyframes kl-pop { to { -webkit-transform: scale(1); } }
        @keyframes kl-slide-up { to { transform: translateY(0); } }
        @-webkit-keyframes kl-slide-up { to { -webkit-transform: translateY(0); } }

        /* ====================================================================
           DESKTOP KEYFRAMES
           ==================================================================== */
        @keyframes kl-bloom-pc {
          0% { transform: scale(1); opacity: 0.30; }
          100% { transform: scale(1.15); opacity: 0.85; }
        }
        @-webkit-keyframes kl-bloom-pc {
          0% { -webkit-transform: scale(1); opacity: 0.30; }
          100% { -webkit-transform: scale(1.15); opacity: 0.85; }
        }
        @keyframes kl-drift-pc {
          0% { transform: translate(0, 0); opacity: 0.30; }
          100% { transform: translate(-4vw, -4vw); opacity: 0.70; }
        }
        @-webkit-keyframes kl-drift-pc {
          0% { -webkit-transform: translate(0, 0); opacity: 0.30; }
          100% { -webkit-transform: translate(-4vw, -4vw); opacity: 0.70; }
        }

        /* ====================================================================
           DESKTOP OVERRIDES (Original Keylight Theme) 
           ==================================================================== */
        @media (min-width: 740px) {
          .kl-shell { color-scheme: light; }
          .kl-brand { width: 41%; border-right: 1px solid var(--line); }
          .kl-auth { flex: 1; }
          .kl-desktop-hide { display: none !important; }

          /* Desktop Overlay */
          .kl-bg-overlay {
            display: block !important;
            background: linear-gradient(to bottom, rgba(3,7,18,0.50) 0%, rgba(3,7,18,0.22) 40%, rgba(3,7,18,0.45) 100%) !important;
          }

          /* Desktop Light Layers */
          .kl-light-warm {
            animation: kl-bloom-pc 5.5s alternate infinite ease-in-out !important;
            -webkit-animation: kl-bloom-pc 5.5s alternate infinite ease-in-out !important;
          }
          .kl-light-cool {
            animation: kl-drift-pc 9s alternate infinite ease-in-out !important;
            -webkit-animation: kl-drift-pc 9s alternate infinite ease-in-out !important;
          }

          /* Left Panel Desktop Overrides */
          .kl-shell .kl-brand-text { color: #ffffff !important; }
          .kl-shell .kl-brand-text span { color: rgba(255, 255, 255, 0.80) !important; }
          
          .kl-shell .kl-hero-h2 {
            color: #ffffff !important;
            font-weight: 600 !important;
            letter-spacing: -0.034em !important;
            text-shadow: 0 2px 18px rgba(0,0,0,0.45) !important;
          }
          .kl-shell .kl-paragraph {
            color: rgba(255, 255, 255, 0.86) !important;
            font-weight: 400 !important;
            text-shadow: 0 1px 10px rgba(0,0,0,0.45) !important;
          }
          
          /* Marquee Mask */
          .kl-marquee-wrap {
            mask-image: linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent) !important;
            -webkit-mask-image: linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent) !important;
          }

          /* Cards */
          .kl-card {
            background: rgba(8,12,28,0.62) !important;
            border: 1px solid rgba(255,255,255,0.14) !important;
            backdrop-filter: blur(14px) saturate(1) !important;
            -webkit-backdrop-filter: blur(14px) saturate(1) !important;
          }
          .kl-shell .kl-card h4 { color: #ffffff !important; font-weight: 600 !important; }
          .kl-shell .kl-card p { color: rgba(255,255,255,0.86) !important; font-weight: 400 !important; }
          .kl-card-icon {
            background: rgba(255,255,255,0.14) !important;
            color: #ffffff !important;
          }
          
          .kl-footer-block { border-top-color: rgba(255, 255, 255, 0.28) !important; }
          .kl-shell .kl-footer-block span { color: rgba(255, 255, 255, 0.80) !important; }
          .kl-shell .kl-maintained { color: rgba(255, 255, 255, 0.90) !important; }

          /* Right Panel Desktop Overrides (Keep existing) */
          .kl-shell .kl-title { color: var(--ink) !important; }
          .kl-shell .kl-sub { color: var(--muted) !important; }
          .kl-shell .kl-label { color: var(--muted) !important; }
          
          .kl-shell .kl-input {
            background: var(--paper);
            border: 1px solid var(--line);
            color: var(--ink) !important;
          }
          .kl-shell .kl-input::placeholder,
          .kl-shell .kl-input::-webkit-input-placeholder,
          .kl-shell .kl-input::-moz-placeholder { color: var(--muted) !important; }
          .kl-input-icon { color: var(--icon); }
          
          .kl-shell .kl-input:focus {
            border-color: #a3a3a3;
            box-shadow: 0 0 0 3px rgba(163, 163, 163, 0.35);
          }
          
          .kl-eye-btn { color: var(--icon); }
          
          .kl-btn-submit {
            background: var(--ink);
            color: var(--on-ink) !important;
          }
          @media (hover: hover) { .kl-btn-submit:hover:not([disabled]) { background: #111827; } }
          
          .kl-shell .kl-auth-footer button { color: var(--muted) !important; }
          @media (hover: hover) { .kl-shell .kl-auth-footer button:hover { color: var(--ink) !important; } }
        }

        /* ====================================================================
           MOBILE / RESPONSIVE
           ==================================================================== */
        @media (max-width: 739.98px) {
          .kl-shell { flex-direction: column; height: auto; }
          .kl-light { display: none; }
          
          .kl-brand-top {
            padding: 32px 24px;
            min-height: auto;
          }
          .kl-brand-top .kl-brand-content { padding: 0; }
          
          .kl-auth {
            padding: 40px 24px 60px;
            flex: none;
            border-radius: 24px 24px 0 0;
            margin-top: -20px;
            z-index: 10;
            min-height: auto;
          }
          .kl-auth-footer {
            position: static;
            margin-top: 32px;
          }
          
          .kl-brand-bottom { padding: 32px 24px; min-height: auto; }
          .kl-brand-bottom .kl-brand-content { padding: 0; }
          
          .kl-mobile-hide { display: none !important; }
        }

        @media (max-width: 639.98px) {
          .kl-modal-back { align-items: flex-end; padding: 0; }
          .kl-modal {
            max-width: 100%;
            border-radius: 28px 28px 0 0;
            transform: translateY(100%);
            -webkit-transform: translateY(100%);
            animation: kl-slide-up 0.2s forwards;
            -webkit-animation: kl-slide-up 0.2s forwards;
            padding-bottom: 28px;
            padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px));
          }
        }

        /* High Contrast mode fallback */
        @media (forced-colors: active) {
          .kl-shell .kl-input { border: 1px solid CanvasText; }
          .kl-btn-submit { border: 1px solid CanvasText; }
        }

        @media (prefers-reduced-motion: reduce) {
          .kl-modal-back, .kl-modal {
            animation: none;
            -webkit-animation: none;
            opacity: 1;
            transform: none;
            -webkit-transform: none;
          }
        }
      `}} />

      <div className="kl-shell" ref={containerRef}>
        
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

            {/* Hidden on mobile, shown on desktop */}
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
          <div className="kl-form-center">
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

          <div className="kl-auth-footer">
            <button type="button" onClick={() => setInfoModal('terms')}>Terms</button>
            <button type="button" onClick={() => setInfoModal('privacy')}>Privacy</button>
            <button type="button" onClick={() => setInfoModal('support')}>Support</button>
          </div>
        </div>

        {/* BOTTOM PANEL (Mobile Only) */}
        <div className="kl-brand kl-brand-bottom kl-desktop-hide">
          <div className="kl-bg-img" style={{ opacity: 0.2 }} />
          <div className="kl-bg-overlay" />
          <div className="kl-brand-content">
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

      {infoModal && (
        <div className="kl-modal-back" onClick={() => setInfoModal(null)} role="dialog" aria-modal="true" aria-label={infoModal}>
          <div className="kl-modal" onClick={e => e.stopPropagation()}>
            <div className="kl-modal__header">
              <h2 className="kl-modal__title">
                {infoModal === 'terms' && 'Terms of Use'}
                {infoModal === 'privacy' && 'Privacy Policy'}
                {infoModal === 'support' && 'Support'}
              </h2>
              <button ref={closeBtnRef} type="button" className="kl-modal__close" onClick={() => setInfoModal(null)} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>
            
            <div className="kl-modal__body">
              {infoModal === 'support' && (
                <>
                  <p className="kl-modal__intro">Need help with access or the portal? Contact the maintainer.</p>
                  <div className="kl-contact-card">
                    <p><strong>Name:</strong> Tafeem (Maintainer)</p>
                    <p><strong>Phone:</strong> 7673930465</p>
                    <p><strong>Email:</strong> esrarabdultafeem@gmail.com</p>
                  </div>
                  <a href="tel:+917673930465" className="kl-modal__btn kl-modal__btn-secondary"><Phone size={18} /> Call Tafeem</a>
                  <a href="https://wa.me/917673930465?text=Assalamu%20Alaikum%20Tafeem%2C%20I%20need%20help%20with%20the%20AIMIM%20Bandlaguda%20Jagir%20Team%20Portal." target="_blank" rel="noopener noreferrer" className="kl-modal__btn kl-modal__btn-primary"><MessageCircle size={18} /> WhatsApp</a>
                  <a href="mailto:esrarabdultafeem@gmail.com?subject=Team%20Portal%20Support" className="kl-modal__btn kl-modal__btn-secondary"><Mail size={18} /> Email</a>
                  <p className="kl-modal__muted">Forgot your passkey? Ask your ward lead or contact Tafeem. Passkeys are never shared over email.</p>
                </>
              )}

              {infoModal === 'terms' && (
                <>
                  <p className="kl-modal__intro">AIMIM Team Portal, DEV 121 Bandlaguda Jagir. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab. Maintained by Tafeem.</p>
                  
                  <div className="kl-modal__section">
                    <h4>1. Authorised use only</h4>
                    <p>This portal is for authorised AIMIM Bandlaguda Jagir team members managing Voter ID application follow-ups. Do not use it for any other purpose.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>2. Keep your passkey private</h4>
                    <p>Your executive passkey is personal to your team. Do not share it, post it, or let anyone outside the team use it. Log out on shared devices.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>3. Handle applicant data responsibly</h4>
                    <p>Applicant names, phone numbers, ward details and application status must only be used to help the applicant with their Voter ID process. Do not copy, export, forward or screenshot this data for any other reason.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>4. Messaging rules</h4>
                    <p>WhatsApp messages sent through the portal must be respectful and limited to application updates. Never message anyone marked "Do Not Contact". Mark a DM as sent only after you actually sent it.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>5. Accuracy</h4>
                    <p>Select your own name when you choose your identity so that DM activity is recorded correctly. Do not mark records on behalf of someone else.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>6. Activity is recorded</h4>
                    <p>Actions such as who marked a DM as sent and when are saved in the shared sheet for team coordination and accountability.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>7. Access and changes</h4>
                    <p>Access can be removed or the passkey changed at any time by the leadership or maintainer. These terms may be updated, and continued use means you accept the latest version.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>8. No guarantees</h4>
                    <p>The portal syncs from a Google Sheet and may be delayed or briefly unavailable. Always confirm important details directly with the applicant or the official Voter ID portal.</p>
                  </div>
                  <p className="kl-modal__muted">
                    Last updated: October 2026<br/>
                    <button type="button" className="kl-modal__link" onClick={() => setInfoModal('support')}>Need help? Contact support</button>
                  </p>
                </>
              )}

              {infoModal === 'privacy' && (
                <>
                  <p className="kl-modal__intro">How the AIMIM Bandlaguda Jagir Team Portal handles information.</p>

                  <div className="kl-modal__section">
                    <h4>1. What we handle</h4>
                    <p>Voter ID application details entered by the team: applicant name, phone number, ward, form type (Form 6 / Form 8), status, application reference, assigned member, remarks and DM status.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>2. Where it is stored</h4>
                    <p>Data is stored in the team's Google Sheet and read by the portal over a secured link. The portal does not run its own separate database.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>3. On your device</h4>
                    <p>Your passkey is kept only in your browser session and is cleared when you log out or close the tab. Your selected team member name is remembered on your device so you do not have to choose it every time. No advertising or tracking cookies are used, and the site is hidden from search engines.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>4. How it is used</h4>
                    <p>Only to track applications, show progress, and contact applicants about their Voter ID status through WhatsApp or phone. Phone numbers are partly masked in the records table.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>5. Sharing</h4>
                    <p>We do not sell or share applicant data with any third party. Messages sent through WhatsApp are handled by WhatsApp under its own policy.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>6. Access control</h4>
                    <p>Only team members with the executive passkey can view data. Applicants marked "Do Not Contact" are never messaged from the portal.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>7. Your rights</h4>
                    <p>An applicant can ask the team at any time to correct or remove their details, or to stop contacting them. Contact support for this.</p>
                  </div>
                  <div className="kl-modal__section">
                    <h4>8. Questions</h4>
                    <p>Reach the maintainer through the Support link: Tafeem, 7673930465, esrarabdultafeem@gmail.com.</p>
                  </div>
                  <p className="kl-modal__muted">
                    Last updated: October 2026<br/>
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