export const CASE_STUDIES = [
  {
    id: 'case-study-1',
    slug: '1',
    label: 'Case Study 01',
    brand: 'Obys Studio — Demo',
    title: 'A UX Case Study: Redesigning the Flagship Experience for Obys Studio',
    intro: [
      'Obys Studio has a strong visual portfolio, but its earlier layout made it difficult for first-time visitors to quickly understand its core services, process, and why they should reach out.',
      'I redesigned the flagship flow using demo content and interactive motion principles to make the product story effortless to scan, explore, and act on.',
    ],
    meta: [
      { label: 'Role', value: 'Product & Web Designer' },
      { label: 'Timeline', value: '2 Weeks' },
      { label: 'Scope', value: 'Homepage & Motion' },
      { label: 'Industry', value: 'Creative Agency' },
    ],
    heroImage: '/projects/obys-agency.png',
    liveUrl: 'https://obys-agency1.netlify.app',
    contextColumns: [
      {
        title: 'The Challenge',
        text: 'Visitors could not immediately tell what services were offered within the first 5 seconds of landing.',
      },
      {
        title: 'Target Audience',
        text: 'Founders, product leads, and marketing teams looking for fast, conversion-focused digital craft.',
      },
      {
        title: 'The Opportunity',
        text: 'Pair high-contrast editorial typography with clear CTAs and structured proof without losing personality.',
      },
    ],
    critiqueStatement:
      'Honestly it didn’t feel like a finished product, more like a visual experiment. Nothing guided the visitor’s eye, and it lacked a clear narrative.',
    critiqueImage: '/projects/exoape-clone.png',
    critiqueCaption:
      'Audit snapshot: competing focal points and buried calls-to-action created friction before users reached the work.',
    decisions: [
      {
        title: '01. Clear Visual Hierarchy',
        text: 'Replaced scattered buttons with a consistent primary/secondary pill system so visitors always know the next action.',
      },
      {
        title: '02. Structured Story Arc',
        text: 'Organized the page into Understand → Evaluate → Act, giving each scroll band one clear job.',
      },
      {
        title: '03. Proof Before Pitch',
        text: 'Surfaced real interactive builds and measurable outcomes early to build immediate credibility.',
      },
    ],
    walkthrough: [
      {
        image: '/vector_hero.jpg',
        caption: 'Redesigned Hero: Clear headline above the fold paired with dual pill CTAs.',
      },
      {
        image: '/projects/langoor-designs.png',
        caption: 'How It Works: 3-step breakdown replacing dense paragraphs with scannable cards.',
      },
      {
        image: '/projects/managemygyms.png',
        caption: 'Use Cases: Clean editorial grid highlighting real-world industry applications.',
      },
    ],
    afterLabel: '/ Case Study 01 — After the Redesign /',
    afterImage: '/projects/obys-agency.png',
    impactTitle: 'Expected Impact',
    impactStats: [
      { value: '+42%', label: 'Clearer first-fold CTA engagement' },
      { value: '3 Steps', label: 'Faster service comprehension' },
      { value: '60fps', label: 'Smooth scroll & motion performance' },
    ],
    nextId: 'case-study-2',
  },
  {
    id: 'case-study-2',
    slug: '2',
    label: 'Case Study 02',
    brand: 'Gearo Store — Demo',
    title: 'A UX Case Study: Streamlining Product Discovery & Checkout for Gearo',
    intro: [
      'Gearo E-commerce needed a cleaner storefront where shoppers could browse categories, compare specs, and move from product card to checkout without visual clutter.',
      'This demo case study walks through the layout restructuring, carousel interactions, and mobile-first checkout polish.',
    ],
    meta: [
      { label: 'Role', value: 'Frontend & UI Designer' },
      { label: 'Timeline', value: '3 Weeks' },
      { label: 'Scope', value: 'Storefront & Cart' },
      { label: 'Industry', value: 'E-Commerce / Retail' },
    ],
    heroImage: '/projects/gearo-ecommerce.png',
    liveUrl: 'https://gearo-e-commerce.netlify.app',
    contextColumns: [
      {
        title: 'The Challenge',
        text: 'Dense product grids and hidden search filters slowed down browsing on both desktop and mobile.',
      },
      {
        title: 'Target Audience',
        text: 'Everyday online shoppers expecting instant filtering, crisp product imagery, and fast checkout.',
      },
      {
        title: 'The Opportunity',
        text: 'Introduce touch-friendly Swiper carousels, clear price hierarchy, and a friction-free cart drawer.',
      },
    ],
    critiqueStatement:
      'Too many competing badges and cramped product cards made browsing feel overwhelming instead of effortless.',
    critiqueImage: '/vestige.jpg',
    critiqueCaption:
      'Initial friction audit: inconsistent spacing and low-contrast actions reduced add-to-cart confidence.',
    decisions: [
      {
        title: '01. Focused Product Cards',
        text: 'Limited each card to image, title, price, and one quick-add action for effortless scanning.',
      },
      {
        title: '02. Fluid Carousel Browsing',
        text: 'Used Swiper.js for responsive horizontal category browsing without bloating vertical scroll.',
      },
      {
        title: '03. Transparent Checkout',
        text: 'Simplified order summary and shipping steps into a single, predictable flow.',
      },
    ],
    walkthrough: [
      {
        image: '/projects/kdk-chaai.png',
        caption: 'Storefront Hero: Featured collection banner with direct category entry.',
      },
      {
        image: '/desert_bg.jpg',
        caption: 'Discovery Flow: Clean filtering and responsive card spacing across viewports.',
      },
      {
        image: '/projects/gearo-ecommerce.png',
        caption: 'Checkout Flow: Clear totals, payment trust cues, and instant confirmation.',
      },
    ],
    afterLabel: '/ Case Study 02 — After the Redesign /',
    afterImage: '/projects/gearo-ecommerce.png',
    impactTitle: 'Expected Impact',
    impactStats: [
      { value: '2.1×', label: 'Faster path from landing to cart' },
      { value: '-35%', label: 'Reduced visual clutter per card' },
      { value: '100%', label: 'Responsive across mobile & desktop' },
    ],
    nextId: 'case-study-1',
  },
]
