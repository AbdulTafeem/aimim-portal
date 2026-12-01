# Performance & Apple / iOS UI Architecture Notes

## 1. Apple / iOS Surface & Blur Budget (`<= 2` Concurrent Blur Layers on Mobile)
- **Eliminated Legacy "Liquid Glass" Overhead:** Removed `LiquidGlass.tsx`, specular rim pseudo-elements, multi-stop gradients, decorative shadows, and external background videos/images across login, dashboard cards, rows, and footer.
- **Strict Backdrop-Filter Budget:** Real `backdrop-filter: saturate(180%) blur(20px)` is restricted exclusively to static chrome (`ios-m-header`, `ios-tabbar`, and `dk-header`), backed by an `@supports` solid 96% opaque fallback. Bottom sheet backdrops use plain `rgba(0, 0, 0, 0.4)` with zero blur.
- **Automatic Low-End Device `lite-mode`:** An inline pre-paint script in `app/layout.tsx` checks `navigator.hardwareConcurrency <= 4`, `navigator.deviceMemory <= 4`, and `navigator.connection.saveData`. When matched, `html.lite-mode` disables all `backdrop-filter` layers and shortens transitions to `80ms`.
- **Reduced Motion (`prefers-reduced-motion`):** Disables non-essential motion, springs, and skeleton pulses globally.

## 2. Compositor-Only Animations (`transform` & `opacity`)
- **Progress Bars & Rings:** All progress indicators (`.bar-fill`, `.dk-progress-fill`) animate strictly via `transform: scaleX(...)` with `transform-origin: left center`. Circular completion rings (`Ring`, `DkRing`) animate via `stroke-dashoffset`.
- **Zero-Re-Render Counters:** `AnimatedNumber` drives `spanRef.current.textContent` directly via Framer Motion `useMotionValue` + `animate` (`tabular-nums`), triggering zero React re-renders during count-ups.
- **60fps Mobile Swipe & Drag:** `SwipeRow` (left-swipe WhatsApp & Mark Sent actions) and `BottomSheet` / `RecordSheet` (drag-to-close) animate strictly via GPU `transform` (`x` / `y`) with non-bouncy Apple springs (`stiffness: 400, damping: 35`).
- **Collapsing iOS Large Title:** `MobileShell` uses a single `useScroll` listener mapped to `opacity` and `y` transforms so scrolling collapses the `34px` large title into the `44px` top bar at 60fps.

## 3. Modular CSS & Code Splitting
- **Modular Stylesheets (Each < 460 Lines):** Split monolithic CSS into `styles/tokens.css`, `styles/base.css`, `styles/components.css`, `styles/mobile.css`, `styles/desktop.css`, and `styles/login.css`.
- **Non-Blocking Search & Navigation:** Search inputs use `useDeferredValue`, filter/tab switches use `startTransition` + `document.startViewTransition`, and heavy panels (`RecordSheet`, `CommandPalette`, `VoterRollSection`, `MeadowFooter`) load lazily via `next/dynamic`.
- **Virtualized & Culled Lists:**
  - `DesktopRecords` and `VoterRollSection` (20,991+ voter rows, fixed `64px` row height) use `@tanstack/react-virtual` (`useWindowVirtualizer`), keeping ~25 DOM nodes mounted at any scroll position.
  - Mobile record lists use `content-visibility: auto; contain-intrinsic-size: auto 68px`, `React.memo` row components, `IntersectionObserver` incremental rendering, and entry animations capped to the first 8 items.

---

## 4. Verification Checklist

### A. Build & Static Checks
1. Run `npx tsc --noEmit` → must exit with `0` TypeScript errors.
2. Run `npm run build` → must complete with `0` build errors and valid PWA manifest/icons in `public/icons/`.

### B. Viewport & Mobile Ergonomics (`360px`, `390px`, `430px`)
1. Open Chrome DevTools Device Toolbar (`Ctrl+Shift+M`) at **360×800** (Moto G / Redmi), **390×844** (iPhone 14), and **430×932** (iPhone Pro Max).
2. Confirm **zero horizontal overflow** (`document.documentElement.scrollWidth <= window.innerWidth`) across Login, Overview, Records, Pending DMs, Analytics, and Record Sheet.
3. Verify every interactive control (`Button`, `IconButton`, tab bar items, passkey eye toggle, search clear button) meets the **44×44px** minimum tap target with `>= 8px` spacing.
4. Focus the passkey input and Records search input on mobile: confirm font size is `17px` (`>= 16px` prevents iOS Safari auto-zoom) and the login form scrolls cleanly into view when the virtual keyboard opens.

### C. Navigation, Sheets & Android Back Button
1. Scroll down on **Overview** and **Records**: verify the `34px` large title collapses smoothly into the `17px` centered header bar.
2. Open a **RecordSheet**, **Filters** sheet, **Account** sheet, or Login **Support/Terms/Privacy** sheet:
   - Drag the top grabber downward (`> 120px` or fast flick) to verify smooth drag-to-close.
   - Press the browser/Android **Back** button while a sheet is open: confirm `useHistoryModal` closes the sheet without exiting the app.
3. Swipe left on a row in **Records**: verify **WhatsApp** and **Mark Sent / Undo** reveal smoothly and snap cleanly.

### D. Appearance (Light, Dark & Lite Mode)
1. Toggle **System**, **Light**, and **Dark** in the Account menu (or DevTools Rendering → `prefers-color-scheme: dark`): verify `#f5f5f7` / `#ffffff` in Light Mode and `#000000` / `#1c1c1e` in Dark Mode, with `#0f7a56` / `#30c48d` accent contrast.
2. Test `document.documentElement.classList.add('lite-mode')` in DevTools Console to confirm blur layers disable cleanly on low-end devices.

### E. Performance & Frame Rate (Moto G Power + 4x CPU Slowdown)
1. In Chrome DevTools **Performance** tab, select **4x CPU slowdown** and mobile preset (**Moto G Power**).
2. Scroll rapidly through **Records** and **DRAFT LIST 2026** (20,991+ rows), type in Search, and switch bottom tabs:
   - Confirm steady **60fps** scroll with zero layout shifts.
   - Confirm keystroke and tab-switch INP stays **< 100ms**.