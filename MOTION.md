# Druximo Motion System

Phase 2 defines a restrained, premium motion system for the portfolio.

## Global rules

- Motion uses transform and opacity wherever possible.
- Lenis runs only on desktop and is disabled for reduced-motion preferences.
- ScrollTrigger refreshes after fonts load and after debounced resize events.
- ScrollTrigger instances and Lenis are destroyed during unmount.
- The static film grain is desktop-only and hidden under reduced motion.

## Motion inventory

| Motion | Duration | Easing | Trigger | Reduced-motion behavior |
| --- | --- | --- | --- | --- |
| Global reveal utility | 700ms | `cubic-bezier(0.16, 1, 0.3, 1)` | `top 85%` | No transform/opacity animation |
| Mask reveal utility | 800ms | `cubic-bezier(0.16, 1, 0.3, 1)` | `top 60%` | No transform/opacity animation |
| Hero countdown | 300ms per count, 3→2→1 | N/A | Initial mount | Countdown and entrance sequence skipped |
| Hero word reveal | 700ms, 90ms stagger | `cubic-bezier(0.16, 1, 0.3, 1)` | Initial mount after countdown | Headline is immediately visible |
| Hero media reveal | 1200ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Initial mount after countdown | Media is immediately visible; guides remain static |
| Hero detail reveal | 600ms, 100ms stagger | `cubic-bezier(0.16, 1, 0.3, 1)` | Initial mount after headline | Details are immediately visible |
| Hero frame guides | 800ms, 40ms stagger | `cubic-bezier(0.16, 1, 0.3, 1)` | Media reveal completes | Guides are static |
| Hero CTA magnetic response | 400ms settle | `power3.out` | Fine-pointer movement | Magnetic response disabled |
| Intro timecode | 24fps for 1200ms | Frame-stepped | Initial mount | Intro tick skipped |
| Filter grid transition | 450ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Filter selection | Transition is skipped |
| Project overlay fade | 350ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Overlay open | Transition is skipped |
| REC pulse | 2400ms loop | Ease-in-out opacity | Ambient | Animation disabled |
| Theme transition | 250ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Theme change | CSS transitions disabled |
| Scroll progress | Scroll-linked | Linear scaleX | Scroll position | Static bar behavior |
| Navigation active underline | 300ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Active section changes | Transition disabled |
| Navigation hover underline | 200ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Link hover/focus | Transition disabled |
| Mobile menu entrance | 300ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Menu opens | Menu appears immediately |
| Mobile menu links | 350ms, 60ms stagger | `cubic-bezier(0.16, 1, 0.3, 1)` | Menu opens | Links appear immediately |
| Footer email underline | 400ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Hover/focus | Transition disabled |

## Reduced motion

`useReducedMotion` subscribes to the system preference and allows motion
lifecycles to stop cleanly when the preference changes. Scroll smoothing,
scroll-linked progress, grain, and animated reveals are disabled.
