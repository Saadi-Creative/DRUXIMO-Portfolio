# Changelog

- Phase 5: enabled strict TypeScript compiler checks in the app and Vite configs.
- Phase 5: removed unused developer-only review and sample-source data files.
- Phase 1 revision: added Navy & Amber and Forest token variants, migrated theme naming, removed undergraduate status, and added WCAG contrast checking.
- Phase 2: added reduced-motion and Lenis lifecycle hooks, motion reveal utilities, desktop-only film grain, enhanced section timecode, and motion documentation.
- `src/hooks/useLenis.ts`: exposed an offset-aware Lenis anchor API so navigation and footer links share smooth-scroll behavior.
- `src/components/LenisScrollProvider.tsx` and `src/lib/lenis-scroll-context.ts`: shared the Lenis anchor API with navigation and footer components.
- `src/hooks/useScrollSpy.ts`: added active-section tracking with scroll, resize, and history updates for navigation state.
- `src/lib/navigation.ts`: exposed only navigation destinations whose optional Work/Reels sections have usable media.
- `src/components/Navigation.tsx`: added scroll-state header, animated active underline, email link, inverse mobile menu, staggered links, and keyboard focus handling.
- `src/components/Footer.tsx`: added dark footer columns, conditional social links, copy-email feedback, dynamic year, and page-load timecode.
- `src/index.css`: styled Phase 3 navigation/footer states and reduced-motion behavior without changing page-section layouts.
- Phase 4: added an availability-safe hero, timed REC intro, masked headline reveal, optional 16:9 reel/poster with frame guides and mute control, verified proof strip, and desktop magnetic email CTA.
- `src/components/Timecode.tsx`: added a 24fps intro timecode tick that respects reduced-motion preferences.
- Phase 10: added a keyboard skip link, dynamic SEO metadata and Person structured data, an SVG favicon, and build-generated robots.txt with an optional sitemap for a configured canonical URL.
- Phase 11: verified responsive behavior across 320–1920px in both themes, reduced motion, keyboard navigation, and empty-data rendering; fixed NodeNext imports in the Vite config after the build exposed type-check errors.
- Added licensed Pexels stock-footage spec media to the hero, showreel, selected work, vertical reels, and before/after demo without inventing clients or outcomes.
