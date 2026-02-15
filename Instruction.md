# Project: Modern Orchard Web & Simple E-shop

## 1. Vision & Style
- **Identity:** A modern, clean farm website for a plum orchard with strawberry/garlic self-picking.
- **Vibe:** "Modern Agriculture" – High-quality photography, plenty of white space, nature-inspired colors (Plum Purple, Strawberry Red, Garlic Cream).
- **History Section:** Narrative-driven (no timeline). Use a mix of large images and text blocks to tell the story of the orchard's growth since 2016.

## 2. Technical Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Payment:** Manual Bank Transfer with Dynamic QR Code (Czech SPD standard).
- **Deployment:** Vercel (recommended for Next.js).

## 3. Page Structure & Features

### A. Homepage
- **Hero Section:** Large, high-quality image of the orchard. 
- **Sticky Countdown Bars:**
    - Bar 1 (Strawberries): Design with red accents/icons.
    - Bar 2 (Garlic): Design with beige/green accents/icons.
    - Logic: Countdown to a specific date. When date is reached, replace countdown with text: "Samosběr právě probíhá".
- **Product Teaser:** Quick links to the Shop.
- **Self-picking Info:** Current status (Traffic light system: Open/Limited/Closed).

### B. E-shop (Simple Flow)
- **Product Catalog:**
    - Plum Jam (2 sizes).
    - Dried Fruit (Apples, Pears, Plums) - 2 sizes each.
    - Apple Juice (Single size).
- **Cart Logic:** Side-drawer cart (Zustand or Context API for state).
- **Checkout:** Simple form (Name, Email, Phone, Shipping address).
- **Payment Page:** After order submission, display order summary and an **Automatic QR Code** generated based on the total price and bank account details (using `sp-qr-platba` or similar logic for Czech QR payment format).

### C. Our Story (Náš Příběh)
- **Content:** Large sections with photos and text.
- **Focus:** The journey from 2016 to today. Clean layout, focus on quality and family-run business feel. No strict timeline, just a beautiful "scroll-through" experience.

## 4. UI/UX Requirements
- **Mobile First:** The self-picking crowd will use phones. Navigation and buttons must be thumb-friendly.
- **Typography:** Serif font for headings (traditional feel), Sans-serif for body (modern readability).
- **QR Code Security:** Ensure the QR code is generated client-side from the order total to avoid middle-man errors.

## 5. Product Data Structure (Mockup)
- Items should have: `id`, `name`, `type`, `size`, `price`, `image`, `description`.