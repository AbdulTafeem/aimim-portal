'use client';
import React, { useEffect, useRef, useState } from 'react';

interface MeadowFooterProps {
  onNavigate?: (tabName: string) => void;
  onOpenInfo?: (type: 'terms' | 'privacy' | 'support') => void;
}

export default function MeadowFooter({ onNavigate, onOpenInfo }: MeadowFooterProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
            if (videoRef.current && document.visibilityState === 'visible') {
              videoRef.current.play().catch(() => {});
            }
          } else {
            if (videoRef.current) {
              videoRef.current.pause();
            }
          }
        });
      },
      { rootMargin: '200px' }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    // Battery saver: Pause the heavy video when the user switches browser tabs
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && videoRef.current) {
        videoRef.current.pause();
      } else if (document.visibilityState === 'visible' && videoRef.current) {
        const rect = footerRef.current?.getBoundingClientRect();
        if (rect && rect.top < window.innerHeight && rect.bottom >= 0) {
          videoRef.current.play().catch(() => {});
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handleNav = (tab: string) => {
    if (onNavigate) {
      onNavigate(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div ref={footerRef} className="mf-root nav-desktop">
      <style dangerouslySetInnerHTML={{ __html: `
        .mf-root {
          font-family: var(--font-inter, -apple-system, sans-serif);
          background: #e9efec;
          border-radius: 40px 40px 0 0;
          overflow: hidden;
          isolation: isolate;
          position: relative;
          height: 90vh;
          min-height: 560px;
          border-top: 1px solid var(--dk-border);
          margin-top: 40px;
        }
        @supports (height: 100svh) {
          .mf-root { height: 90svh; }
        }
        
        .mf-video-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 15%, black 45%);
          mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 15%, black 45%);
          background: linear-gradient(to bottom, #0f7a56, #0b1f17), url('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261014_121838_c97d0940-f430-4304-8573-4f47ee44f447.png') center bottom / cover no-repeat;
        }

        .mf-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center bottom;
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }
        .mf-video.is-loaded {
          opacity: 1;
        }

        .mf-content-layer {
          position: relative;
          z-index: 3;
          max-width: 1200px;
          margin: 0 auto;
          padding: clamp(48px, 8vh, 86px) 60px 0;
          display: grid;
          grid-template-columns: 440px 1fr 1fr;
          gap: 48px;
        }

        .mf-root .mf-giant-text {
          position: absolute; left: 50%; bottom: 2vh; transform: translateX(-50%);
          font-size: clamp(140px, 21vw, 380px); line-height: 1; letter-spacing: -0.04em;
          font-weight: 800 !important; white-space: nowrap;
          background: linear-gradient(to bottom, rgb(255 255 255 / .92), rgb(226 228 250 / .55) 55%, rgb(255 255 255 / .75));
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
          pointer-events: none; z-index: 6;
        }

        .mf-bottom-fog {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 12%;
          background: linear-gradient(to top, #e2e3f1 0%, rgb(226 227 241 / .6) 30%, rgb(226 227 241 / 0) 100%);
          z-index: 5;
          pointer-events: none;
        }

        .mf-brand { display: flex; flex-direction: column; gap: 16px; }
        .mf-logo-group { display: flex; align-items: center; gap: 12px; }
        .mf-logo { width: 32px; height: 32px; border-radius: 8px; border: 1px solid rgba(15,23,42,0.10); }
        
        .mf-root h3, .mf-root h2 { font-size: 14px; color: #0b1f17 !important; font-weight: 700 !important; margin: 0; letter-spacing: 0.05em; text-transform: uppercase; }
        .mf-root .mf-title { font-size: 16px; letter-spacing: -0.01em; text-transform: none; }
        
        .mf-root p, .mf-root div, .mf-root button { color: #4b5563 !important; font-weight: 500 !important; }
        .mf-desc { font-size: 14px; margin: 0; line-height: 1.5; max-width: 400px; }
        .mf-copy { font-size: 13px; margin-top: 24px; }

        .mf-col h3 { margin: 0 0 16px 0; }
        .mf-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
        
        .mf-link-btn {
          background: none; border: none; padding: 0; font-family: inherit; font-size: 14px;
          cursor: pointer; text-align: left; transition: color 0.2s; display: block;
        }
        .mf-link-btn:hover { color: #0b1f17 !important; }
        
        @media print { .mf-root { display: none !important; } }
      `}} />

      <div className="mf-video-layer">
        {shouldLoadVideo && (
          <video 
            ref={videoRef}
            src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4d01c727-d9c5-47c8-a778-35a451ffd39f.mp4"
            poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261014_121838_c97d0940-f430-4304-8573-4f47ee44f447.png"
            playsInline
            muted
            loop
            autoPlay
            preload="none"
            className="mf-video"
            onLoadedData={(e) => (e.target as HTMLVideoElement).classList.add('is-loaded')}
          />
        )}
      </div>

      <footer className="mf-content-layer" role="contentinfo">
        <div className="mf-brand">
          <div className="mf-logo-group">
            <img src="/images.jpg" alt="AIMIM Logo" className="mf-logo" decoding="async" />
            <h2 className="mf-title">AIMIM Portal</h2>
          </div>
          <p className="mf-desc">Voter ID Dashboard<br/>Bandlaguda Jagir Constituency. DEV 121. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab.</p>
          <div className="mf-copy">
            © {new Date().getFullYear()} AIMIM Bandlaguda Jagir.<br/>
            Built with love by Tafeem.
          </div>
        </div>

        <nav className="mf-col" aria-label="Footer Navigation">
          <h3>Navigation</h3>
          <ul className="mf-list">
            <li><button className="mf-link-btn" onClick={() => handleNav('Overview')}>Overview</button></li>
            <li><button className="mf-link-btn" onClick={() => handleNav('Records')}>Records directory</button></li>
            <li><button className="mf-link-btn" onClick={() => handleNav('Pending DMs')}>Action desk</button></li>
            <li><button className="mf-link-btn" onClick={() => handleNav('Analytics')}>Analytics</button></li>
          </ul>
        </nav>

        <nav className="mf-col" aria-label="Legal & Support">
          <h3>Help & Legal</h3>
          <ul className="mf-list">
            <li><button className="mf-link-btn" onClick={() => onOpenInfo?.('support')}>Support</button></li>
            <li><button className="mf-link-btn" onClick={() => onOpenInfo?.('privacy')}>Privacy policy</button></li>
            <li><button className="mf-link-btn" onClick={() => onOpenInfo?.('terms')}>Terms of use</button></li>
          </ul>
        </nav>
      </footer>

      <div className="mf-giant-text" aria-hidden="true">AIMIM</div>
      <div className="mf-bottom-fog" aria-hidden="true" />
    </div>
  );
}