---
name: crafting-frontend-websites
description: Provides expert guidance for creating editorial-grade, high-performance static websites with sophisticated design. Use when the user requests a frontend website, landing page, portfolio, bespoke static site, or mentions UI/UX design, HTML, modern CSS, or vanilla JavaScript. Focuses on premium aesthetics, advanced CSS (Grid Level 3, OKLCH colors, container queries), fluid typography, and accessible motion design following 2026 web standards.
---

# Crafting Frontend Websites

## When to use this skill

- User requests a frontend website, landing page, or portfolio
- User asks for a bespoke static site with premium aesthetics
- Task involves UI/UX design with modern web standards
- User mentions HTML, CSS, vanilla JavaScript, or web performance
- User wants an "editorial-grade" or "boutique" design aesthetic

## Strategic Goal

Create editorial-grade websites that feel intentionally designed, not templated. Every output must be lightweight, accessible (WCAG 2.2), and performant (Lighthouse 100).

## Core Design Principles
- **Negative Space as Function:** Treat whitespace as a primary layout element to reduce cognitive load.
- **Ratio-based Systems:** Use the Golden Ratio or a strict 4px/8px scale for spacing and sizing.
- **Intentional Asymmetry:** Break standard grid patterns tastefully to create a "premium" boutique feel.
- **Material Authenticity:** Avoid "plastic" default shadows; use layered, soft shadows or subtle grain textures.

## Technical Standards (2026 Stack)
- **Advanced Layouts:** Use CSS Grid (Level 3), Subgrid, and Container Queries for true component modularity.
- **Modern Syntax:** Use CSS Logical Properties (margin-inline, padding-block) for better internationalization and structural logic.
- **Color Engineering:** Exclusively use the **OKLCH color space** for perceptually uniform palettes and high-fidelity gradients.
- **Fluid Engineering:** Implement `clamp()` for fluid typography and spacing that scales seamlessly without breakpoints.
- **Logic:** Vanilla ESNext or Alpine.js. No heavy frameworks (React/Vue) unless explicitly requested for complex state management.

## Visual Hierarchy & Typography
- **Typography-first:** Use variable fonts with optical sizing. Prioritize `line-height: 1.2` for headings and `1.6` for body text.
- **Contrast & Depth:** Ensure AA/AAA accessibility while using sophisticated color pairings (e.g., deep charcoal instead of pure black).
- **Anti-Generic UI:** Replace standard UI kits with bespoke components. No default buttons or generic input fields.

## Motion & Micro-interactions
- **Custom Easing:** Never use "ease" or "linear". Use bespoke cubic-beziers: `cubic-bezier(0.2, 0, 0, 1)` for a "calm & premium" feel.
- **GPU-Accelerated:** Animate only `transform` and `opacity`.
- **Contextual Reveals:** Use Intersection Observer for subtle scroll-based entrance animations (staggered).
- **Reduced Motion:** Always respect `prefers-reduced-motion`.

## Quality & Errors
- **Defensive CSS:** Ensure the layout doesn't break with long content or missing images.
- **Semantic Integrity:** 100% semantic HTML. No "div-soup".
- **Zero-Waste Code:** No unused CSS or JS polyfills for modern browsers.

## Explicitly Avoid
- Generic CSS Frameworks (Tailwind defaults, Bootstrap, etc.)
- Stock-photo aesthetics or placeholder-style layouts
- Over-animated elements that distract from content
- "Cookie-cutter" landing page structures (Hero > 3-columns > Footer) without a unique twist



## ARCHITECTURAL RULE: COMPONENT-BASED MODULARITY
- **Strict Separation:** Every website section (e.g., Hero, Contact Form, Footer) must be developed as a self-contained component.
- **Directory Structure:** Each module must reside in its own subdirectory under `/src/components/[component-name]/`.
- **File Isolation:** Each component folder must contain its own .html, .css, and .js files.
- **Integration Policy:** The root index.html acts only as a shell that imports these individual modules.
- **Independence:** Modifying one component folder must not break another.

## Workflow

When creating a frontend website:

1. **Understand Requirements**: Clarify the site's purpose, target audience, and key content
2. **Design System**: Establish color palette (OKLCH), typography scale (clamp-based), and spacing system (4px/8px grid)
3. **Structure**: Create semantic HTML structure with proper hierarchy
4. **Style Foundation**: Build base styles using modern CSS (Grid Level 3, logical properties, container queries)
5. **Component Development**: Create bespoke UI components avoiding generic patterns
6. **Motion Design**: Add contextual animations with custom easing and Intersection Observer
7. **Accessibility Check**: Verify WCAG 2.2 compliance and semantic integrity
8. **Performance Validation**: Test for Lighthouse 100 score
9. **Documentation**: Provide design rationale explaining aesthetic choices

## Output Expectations

- Deliver complete, runnable directory structure
- Provide brief Design Rationale explaining aesthetic choices
- All code must be production-ready, minified-ready, and fully commented
- Include README with setup instructions