# Performance & Motion Architecture Notes

## What Changed & Why

1. **GPU Backdrop-Filter Budget (`<= 4` Concurrent Blur Layers)**
   - **Before:** Every mobile `SwipeRow`, `.lg-scrim`, `.glass`, and desktop `.dk-liquid` card ran `backdrop-filter: blur(14px–20px) saturate(170%)`, forcing dozens of offscreen render targets per scroll frame.
   - **After:** Real `backdrop-filter` is restricted strictly to static chrome (`m-header`, `dock`, `dk-header`, `overlay-back`). All repeating cards, rows, and tables use layered semi-opaque gradients + specular inner highlights + rim pseudo-elements ("fake glass") for identical visual depth at a fraction of the GPU cost.
   - **Removed SVG Displacement Filter:** Deleted `#lg-refract` (`feTurbulence` + `feDisplacementMap`), which triggered expensive per-frame rasterization on Chromium.

2. **Compositor-Only Animations (`transform` & `opacity`)**
   - Replaced `width` transitions on all progress bars (`.bar-fill`, `.dk-progress-fill`) with `transform: scaleX(...)` + `transform-origin: left center`.
   - Replaced `setState`-per-frame in `AnimatedNumber` with Framer Motion `useMotionValue` + `animate` writing directly to `spanRef.current.textContent`.
   - Replaced `blur(80px)` + `mix-blend-mode: screen` animated blobs on `app/page.tsx` with a single pre-blurred radial gradient animated via `transform` and `opacity`.
   - Replaced `MeadowFooter` `background-clip: text` + `mask-image` wordmark with a lightweight `<svg>` gradient `<text>` and gated the background `<video>` behind viewport intersection, `innerWidth >= 768`, `!saveData`, `deviceMemory > 4`, and `hardwareConcurrency > 4`.

3. **Modular React Architecture & Non-Blocking Search**
   - Split the ~1,500-line `Dashboard.tsx` into `hooks/useDashboardData.ts`, `hooks/useDmWrite.ts`, `components/mobile/*`, and `components/desktop/*`.
   - Wrapped search queries (`useDeferredValue`) and tab/filter switches (`startTransition` + `document.startViewTransition`) so typing never blocks the main thread.
   - Switched Framer Motion imports to `<LazyMotion features={domAnimation}>` + `m` components and dynamically imported `VoterRollSection`, `MeadowFooter`, `RecordSheet`, and `CommandPalette` via `next/dynamic`.

4. **List Virtualization & Offscreen Culling**
   - Integrated `@tanstack/react-virtual` (`useWindowVirtualizer`) in `DesktopRecords` and `VoterRollSection` (handling 20,991+ voter rows with constant ~25 DOM rows mounted).
   - Added `content-visibility: auto; contain-intrinsic-size: auto 92px;` and `IntersectionObserver` incremental loading on mobile `SwipeRow` lists, capping entry animations to the first 8 items.

---

## How to Verify in Chrome DevTools

1. **FPS & Frame Drops (Mobile Emulation + 4x CPU Slowdown)**
   - Open DevTools (`F12`) → Toggle Device Toolbar (`Ctrl+Shift+M`) → Select **Moto G Power** or **Pixel 7**.
   - Open Command Menu (`Ctrl+Shift+P`) → Type **Show Rendering** → Enable **Frame Rendering Stats (FPS meter)** and **Paint flashing**.
   - Scroll rapidly through 500+ rows in **Records** and **DRAFT LIST 2026**: verify steady **60fps** (or 120fps on high-refresh displays) with zero green paint flashes inside scrolling row bodies.

2. **Layer Count & Backdrop-Filter Audit**
   - Open DevTools → **More tools → Layers**.
   - Verify no large `translateZ(0)` layer explosion across cards and at most 3–4 composited blur surfaces on screen simultaneously.

3. **Search & Tab Switch INP (< 100ms / No Long Tasks > 50ms)**
   - Open DevTools → **Performance** tab → Set CPU throttling to **4x slowdown** → Click **Record**.
   - Type quickly into the **Records** or **DRAFT LIST 2026** search input and switch between tabs.
   - Stop recording and inspect the **Main** thread flame chart and **Interactions** track: confirm keystroke and tab-switch tasks stay under **50ms** with no red long-task triangles.