// app/page.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import {
  KeyRound,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  RefreshCw,
  MessageCircle,
  BarChart3,
  Phone,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import Dashboard from '@/components/Dashboard';
import CivicIsometricMark from '@/components/CivicIsometricMark';
import { Button, BottomSheet, GroupedList, ListRow } from '@/components/UIComponents';
import { INFO_CONTENT } from '@/lib/utils';
import { EASE_OUT_EXPO } from '@/lib/motion';
import '../styles/login.css';

const FEATURE_CARDS = [
  {
    icon: RefreshCw,
    title: 'Live Directory Sync',
    desc: 'Syncs every 2 minutes with the central constituency register',
  },
  {
    icon: MessageCircle,
    title: 'Direct Citizen Alerts',
    desc: 'Official WhatsApp updates for approvals, pending reviews, and corrections',
  },
  {
    icon: BarChart3,
    title: 'Electoral Roll Verification',
    desc: 'Ward-level tracking and voter roll search across Parts 97–122',
  },
];

export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passkey, setPasskey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [infoModal, setInfoModal] = useState<null | 'terms' | 'privacy' | 'support'>(null);
  const [currentYear, setCurrentYear] = useState(2026);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    try {
      sessionStorage.removeItem('aimim_exec_token');
    } catch {}

    let active = true;
    fetch('/api/auth/session', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    })
      .then((res) => {
        if (!active) return;
        if (res.ok) {
          setIsAuthenticated(true);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setIsCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanKey = passkey.trim();
    if (!cleanKey) {
      setError('Please enter your authorized passkey.');
      return;
    }
    if (isSubmitting) return;
    setIsSubmitting(true);

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey: cleanKey }),
        ...(controller ? { signal: controller.signal } : {}),
      });

      const json = await res.json().catch(() => null);
      if (res.ok && json?.status === 'success') {
        setPasskey('');
        setIsAuthenticated(true);
      } else if (res.status === 429) {
        setError(json?.message || 'Too many attempts. Please wait and try again.');
      } else {
        setError(json?.message || 'Invalid executive passkey. Please try again.');
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        setError('Connection timed out. Check your network.');
      } else {
        setError('Connection failed. Please try again.');
      }
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } catch {}
    try {
      sessionStorage.removeItem('aimim_exec_token');
    } catch {}
    setIsAuthenticated(false);
    setPasskey('');
  };

  const handleInputFocus = () => {
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 150);
  };

  if (isCheckingSession) {
    return (
      <div
        style={{
          minHeight: '100dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--bg-page)',
        }}
      >
        <Loader2 style={{ width: 28, height: 28, color: 'var(--accent)' }} className="animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <LazyMotion features={domAnimation}>
        <Dashboard sessionToken="cookie-session" onLogout={handleLogout} />
      </LazyMotion>
    );
  }

  const enterProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.22, ease: EASE_OUT_EXPO },
      };

  return (
    <LazyMotion features={domAnimation}>
      <div className="mn-login-shell">
        <m.main className="mn-login-container" {...enterProps}>
          {/* Brand, Multilingual Header & Feature Panel */}
          <section className="mn-login-brand">
            <div className="mn-login-header">
              <div className="mn-login-emblem">
                <img src="/images.jpg" alt="AIMIM Bandlaguda Jagir" width={60} height={60} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="mn-login-eyebrow">Constituency Voter Helpdesk · DEV 121</span>
                <h1 className="mn-login-title">AIMIM Bandlaguda Jagir</h1>
                <div className="mn-login-multilingual">
                  <span className="font-urdu" lang="ur" dir="rtl">
                    آل انڈیا مجلس اتحاد المسلمین بندلہ گوڑہ جاگیر
                  </span>
                  <span aria-hidden="true" style={{ color: 'var(--gold)' }}>
                    ·
                  </span>
                  <span className="font-hindi" lang="hi">
                    एआईएमआईएम बंदलागुड़ा जागीर
                  </span>
                </div>
                <p className="mn-login-sub">
                  Official Voter ID facilitation, ward-wise electoral roll verification, and direct citizen status updates for Bandlaguda Jagir (Parts 97–122).
                </p>
              </div>
            </div>

            <div aria-label="Portal highlights" className="mn-login-highlights">
              {FEATURE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="mn-login-highlight">
                    <div className="mn-login-highlight__icon" aria-hidden="true">
                      <Icon size={16} />
                    </div>
                    <div>
                      <h2 className="mn-login-highlight__title">{card.title}</h2>
                      <p className="mn-login-highlight__desc">{card.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Passkey Card + Interactive Isometric Civic Figure */}
          <section className="mn-login-card" aria-label="Team sign in">
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                paddingBottom: 8,
                borderBottom: '1px solid var(--divider)',
              }}
            >
              <CivicIsometricMark plateColor="var(--bg-card)" />
            </div>

            <div className="mn-login-card__head">
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--accent)',
                  fontSize: 12,
                  fontWeight: 600,
                  marginBottom: 4,
                }}
              >
                <ShieldCheck size={15} />
                <span>Authorized Executive Access</span>
              </div>
              <h2 className="mn-login-card__title">Executive Sign In</h2>
              <p className="mn-login-card__sub">Enter your authorized passkey to access constituency records.</p>
            </div>

            <form ref={formRef} onSubmit={handleLogin} className="mn-login-form" noValidate>
              <div className={`mn-passkey-field ${error ? 'mn-passkey-field--error' : ''}`}>
                <KeyRound size={18} className="mn-passkey-icon" aria-hidden="true" />
                <input
                  id="passkey-input"
                  className="mn-passkey-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Executive passkey"
                  aria-label="Executive passkey"
                  value={passkey}
                  onFocus={handleInputFocus}
                  onChange={(e) => {
                    setPasskey(e.target.value);
                    if (error) setError('');
                  }}
                  required
                  autoComplete="current-password"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                />
                <button
                  type="button"
                  className="mn-passkey-eye"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide passkey' : 'Show passkey'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="mn-login-error-slot" aria-live="polite">
                {error && (
                  <span className="mn-login-error" role="alert">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>{error}</span>
                  </span>
                )}
              </div>

              <Button type="submit" variant="primary" block disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  'Access Portal'
                )}
              </Button>
            </form>
          </section>
        </m.main>

        {/* Minimal Footer */}
        <footer className="mn-login-footer">
          <p className="mn-login-copy">
            Under Shaik Rafeeq Sahab · Maintained by Tafeem · &copy; {currentYear} AIMIM Bandlaguda Jagir
          </p>
          <div className="mn-login-links">
            <button type="button" className="mn-login-link-btn" onClick={() => setInfoModal('terms')}>
              Terms
            </button>
            <button type="button" className="mn-login-link-btn" onClick={() => setInfoModal('privacy')}>
              Privacy
            </button>
            <button type="button" className="mn-login-link-btn" onClick={() => setInfoModal('support')}>
              Support
            </button>
          </div>
        </footer>
      </div>

      {/* Info / Contact Bottom Sheet */}
      <BottomSheet
        open={!!infoModal}
        onClose={() => setInfoModal(null)}
        title={infoModal ? INFO_CONTENT[infoModal].title : ''}
        ariaLabel={infoModal ? INFO_CONTENT[infoModal].title : 'Information'}
      >
        {infoModal === 'support' && (
          <div className="ios-info-stack">
            <p className="caption">{INFO_CONTENT.support.intro}</p>

            <GroupedList header="Maintainer Contact">
              <ListRow title="Name" subtitle={INFO_CONTENT.support.contact.name} />
              <ListRow
                title="Phone"
                subtitle={INFO_CONTENT.support.contact.phone}
                chevron
                onClick={() => {
                  window.location.href = `tel:+91${INFO_CONTENT.support.contact.phone}`;
                }}
              />
              <ListRow
                title="Email"
                subtitle={INFO_CONTENT.support.contact.email}
                chevron
                onClick={() => {
                  window.location.href = `mailto:${INFO_CONTENT.support.contact.email}?subject=Team%20Portal%20Support`;
                }}
              />
            </GroupedList>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <a
                href={INFO_CONTENT.support.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-btn ios-btn--primary ios-btn--block"
              >
                <MessageCircle size={18} /> Message on WhatsApp
              </a>
              <a
                href={`tel:+91${INFO_CONTENT.support.contact.phone}`}
                className="ios-btn ios-btn--secondary ios-btn--block"
              >
                <Phone size={18} /> Call Tafeem
              </a>
              <a
                href={`mailto:${INFO_CONTENT.support.contact.email}?subject=Team%20Portal%20Support`}
                className="ios-btn ios-btn--secondary ios-btn--block"
              >
                <Mail size={18} /> Send Email
              </a>
            </div>

            <p className="fine-print">{INFO_CONTENT.support.note}</p>
          </div>
        )}

        {(infoModal === 'terms' || infoModal === 'privacy') && (
          <div className="ios-info-stack">
            <p className="caption">{INFO_CONTENT[infoModal].intro}</p>
            {INFO_CONTENT[infoModal].sections?.map((sec, idx) => (
              <div key={idx} className="ios-info-section">
                <h4>{sec.h}</h4>
                <p>{sec.p}</p>
              </div>
            ))}
            <p className="fine-print">
              Last updated: {INFO_CONTENT[infoModal].lastUpdated} ·{' '}
              <button
                type="button"
                onClick={() => setInfoModal('support')}
                style={{ color: 'var(--accent)', fontWeight: 600 }}
              >
                Contact support
              </button>
            </p>
          </div>
        )}
      </BottomSheet>
    </LazyMotion>
  );
}
