export const caseStudies = {
  tutoz: {
    id: 'tutoz',
    title: 'Tutoz',
    tagline: 'Where Every Doubt Leads to Discovery',
    subtitle: "India’s First AI-Powered STEM & Competitive Exam Learning App",
    category: 'EdTech & AI Mobile App',
    role: 'Lead Mobile UI/UX Designer',
    collaboration: 'IIT Palakkad & Revin Techno Solutions (SATCARD Incubator)',
    timeline: '4 Months (0 to 1 Launch)',
    platform: 'iOS & Android Native Mobile',
    tools: ['Figma', 'FigJam', 'Tokens Studio', 'ProtoPie', 'LaTeX Render Engine'],
    liveUrl: 'https://tutoz.in/',
    domain: 'tutoz.in',
    heroTag: 'AI Learning App • IIT Palakkad Collaboration',
    theme: {
      primary: '#0284C7',
      secondary: '#0369A1',
      accent: '#F59E0B',
      brandGradient: 'from-sky-500 to-indigo-600',
      bgGradient: 'from-sky-50/70 via-white to-blue-50/30',
      pillBg: 'bg-sky-100 text-sky-800 border-sky-200/80',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      cardBg: 'bg-[#F0F9FF]',
      buttonBg: 'bg-[#E0F2FE] hover:bg-[#BAE6FD]',
      buttonText: 'text-sky-950',
      accentColor: 'text-sky-600',
    },
    executiveSummary: `Tutoz is India’s first AI-powered learning app, developed in collaboration with researchers from IIT Palakkad to assist high school and competitive entrance exam students (JEE, NEET, CAT). As the Lead Mobile UI/UX Designer, I was entrusted with architecting the entire mobile screen experience—including the splash & progressive onboarding, personalized home dashboard, leaderboard & gamification, digital notebooks, subjects directory, real-time AI doubt solver chat, and the camera/image formula search interface.`,
    challenge: {
      title: 'The Challenge: Cognitive Overload & Delayed Doubt Resolution',
      description: 'Students preparing for high-stakes STEM entrance exams frequently get stuck on complex physics derivations and calculus problems late at night. Traditional coaching centers and textbook answer keys either skip crucial intermediary steps or require students to wait days for teacher feedback. Generic AI chatbots fail because they generate unbroken walls of text, hallucinate formulas, or give away final answers without fostering true Socratic comprehension.',
      bullets: [
        'Late-night doubt paralysis: Significant study time is lost waiting for doubt clearance or parsing confusing online forums.',
        'High cognitive friction: Complex LaTeX formulas and scientific diagrams render poorly on mobile screens without proper hierarchy.',
        'Spoon-feeding risk: Students need guided step-by-step reasoning rather than just the final answer.'
      ]
    },
    solution: {
      title: 'The Solution: Socratic AI with Multimodal Interaction',
      description: 'A mobile-first learning experience engineered around step-by-step comprehension. Students can snap a photo of any handwritten or textbook formula, receive verified breakdowns chunked into interactive stages, review weak topics in automated Smart Notebooks, and stay motivated through peer leaderboards.',
      bullets: [
        'Multi-modal input: Sub-3-second photo scan, voice query, and specialized mathematical formula input.',
        'Chunked Socratic explanation stages with interactive "Explain this step simply" hints.',
        'Automated error logbooks and formula revision flashcards with spaced repetition.',
        'IIT Palakkad verified pedagogical standards to prevent hallucinated answers.'
      ]
    },
    metrics: [
      { label: 'Doubt Resolution Flow', value: 'Instant AI', sub: 'From photo capture to guided step-by-step explanation' },
      { label: 'Learning Continuity', value: 'Guided', sub: 'Driven by streak loops & personal revision notebooks' },
      { label: 'Pedagogical Alignment', value: 'IIT-Reviewed', sub: 'Structured around IIT Palakkad Socratic teaching standards' },
      { label: 'Step-by-Step Clarity', value: 'Chunked UI', sub: 'Breaks multi-step STEM derivations into digestible stages' },
    ],
    personas: [
      {
        name: 'Aarav Sharma',
        role: '12th Grade JEE Main & Advanced Aspirant',
        avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
        quote: "I waste 45 minutes stuck on one thermodynamics derivation when studying late at night. I need step-by-step guidance, not just the final numerical answer.",
        goals: [
          'Immediate late-night doubt clearing without waiting for next day coaching',
          'Structured revision of weak physics formulas before mock exams'
        ],
        frustrations: [
          'Textbook solutions skip the crucial step 3 to step 4 derivation',
          'Generic chatbots write essays instead of formula equations'
        ]
      },
      {
        name: 'Dr. K. Menon',
        role: 'Senior Academic Mentor & STEM Educator',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        quote: "Students must understand the core principle behind the math, rather than passively copying AI-generated answers into their homework.",
        goals: [
          'Encourage active Socratic questioning and conceptual mastery',
          'Identify common learning gaps and formula misapplications in class'
        ],
        frustrations: [
          'AI tools that spoon-feed answers without educational breakdown',
          'Lack of student error tracking to identify recurring misconceptions'
        ]
      }
    ],
    userFlowSteps: [
      { step: '01', title: 'Multimodal Input', desc: 'Student snaps a camera photo of textbook formula or types question' },
      { step: '02', title: 'OCR & Verification', desc: 'Precision loupe crops equation, verifies LaTeX symbols in real-time' },
      { step: '03', title: 'Socratic Breakdown', desc: 'AI splits solution into step-by-step collapsible checkpoints' },
      { step: '04', title: 'Error Logging', desc: 'Auto-saves tricky steps to student Smart Notebook with spaced review' }
    ],
    designSystem: {
      colors: [
        { name: 'Sky Core 600', hex: '#0284C7', role: 'Primary Brand & CTAs', contrast: 'AAA on white' },
        { name: 'Deep Slate 900', hex: '#0C4A6E', role: 'Headings & Primary Text', contrast: 'AAA' },
        { name: 'Amber Reward 500', hex: '#F59E0B', role: 'Streak, Badges & Trophies', contrast: 'AA' },
        { name: 'Emerald Verified 500', hex: '#10B981', role: 'Correct Steps & Formulas', contrast: 'AAA' },
        { name: 'Canvas Surface 50', hex: '#F8FAFC', role: 'Notebook Card Backgrounds', contrast: 'Base' }
      ],
      typography: {
        family: 'Plus Jakarta Sans (UI) & JetBrains Mono (LaTeX / Math)',
        weights: ['Medium (500)', 'SemiBold (600)', 'ExtraBold (800)'],
        notes: 'Dedicated mathematical token sizing ensuring exponents, subscripts, and square roots maintain optimal legibility on compact 360px mobile viewports.'
      },
      tokens: {
        spacing: '8pt spatial grid (8px, 16px, 24px, 32px)',
        radius: '16px card radiuses, 12px pill buttons, 9999px full-rounded badges',
        touchTarget: 'Minimum 48px interactive touch area across all mobile buttons and formula chips'
      }
    },
    screens: [
      {
        id: 'splash',
        title: '01 • Splash & Progressive Onboarding',
        tagline: 'Frictionless entry and rapid academic profile personalization',
        badge: 'First Impression',
        description: 'Designed a lightweight 3-step onboarding flow. Instead of demanding lengthy registration upfront, students pick their target exam (JEE Main/Adv, NEET, CAT, CBSE), select their current grade, and solve their first sample doubt within 45 seconds of downloading.',
        features: [
          'Minimalist branding splash featuring the Tutoz discovery loop',
          'One-tap visual exam selector cards (JEE, NEET, CAT, CBSE 11-12)',
          'Instant "Try One Doubt Free" trial mode before mandatory signup',
          'Pedagogical confidence priming backed by IIT Palakkad pedigree'
        ],
        mockupType: 'tutoz-splash'
      },
      {
        id: 'home',
        title: '02 • Personalized Home Dashboard',
        tagline: 'Daily study momentum, streak rings, and 1-tap doubt launcher',
        badge: 'Habit Formation',
        description: 'Crafted a dashboard focused on reducing friction to zero. A prominent universal search bar allows camera, voice, or text input instantly, complemented by daily practice streak circles, exam countdowns, and topic mastery progress bars.',
        features: [
          'Universal "Ask Any Doubt" search launcher with camera & voice triggers',
          'Dynamic daily study streak counter with milestone unlock rewards',
          'Subject mastery bars for Physics, Chemistry, and Mathematics',
          'Recent query timeline and recommended 5-minute concept refresher capsules'
        ],
        mockupType: 'tutoz-home'
      },
      {
        id: 'chat',
        title: '03 • AI Chat & Real-Time Doubt Solver',
        tagline: 'Socratic step-by-step problem breakdown with verified LaTeX formatting',
        badge: 'Flagship Screen',
        description: 'The core heart of Tutoz. Unlike standard conversational bots that dump long unbroken paragraphs, this interface chunks derivations into distinct logical steps. Students can expand any step for a deeper conceptual breakdown, request an alternative solving method, or save the solution to their revision binder.',
        features: [
          'Step-by-step collapsible proof stages with checkmark indicators',
          'Native LaTeX rendering for complex calculus, vectors, and chemical equations',
          'Interactive hint chips: "Explain simply", "Show alternative method", "Practice similar"',
          'One-tap bookmark to Smart Notebook revision error log'
        ],
        mockupType: 'tutoz-chat'
      },
      {
        id: 'imagesearch',
        title: '04 • Image Search / Formula Scan',
        tagline: 'Snap, crop, and solve handwritten or textbook equations in seconds',
        badge: 'Multimodal Input',
        description: 'Engineered a camera viewfinder tailored for STEM textbooks. Incorporates corner-adjustment handles, real-time formula bounding box highlighting, perspective rectification, and a quick equation preview parser before submitting to the AI engine.',
        features: [
          'Tactile corner-drag crop box with zoom loupe for precise equation selection',
          'High-contrast binarization filter for dimly lit late-night desk study',
          'Multi-crop support for capturing related question figures/diagrams',
          'Gallery import and instant flashlight shortcut'
        ],
        mockupType: 'tutoz-scan'
      },
      {
        id: 'subjects',
        title: '05 • Subjects & Curriculum Hub',
        tagline: 'Structured curriculum mapping from foundational concepts to JEE Advanced',
        badge: 'Academic Taxonomy',
        description: 'Organized thousands of STEM topics into an intuitive hierarchical tree. Students can filter by syllabus board (CBSE, State, JEE, NEET) and drill down into sub-topics with difficulty badges and formula cheat sheets.',
        features: [
          'Color-coded subject hubs with custom scientific illustrations',
          'Difficulty tier indicators (Foundation, Intermediate, Advanced Exam Level)',
          'Instant formula cheat sheet drawer accessible during practice',
          'Offline download support for students with intermittent mobile connectivity'
        ],
        mockupType: 'tutoz-subjects'
      },
      {
        id: 'leaderboard',
        title: '06 • Leaderboard & Gamification',
        tagline: 'Healthy peer motivation through streak ranks and scholar leagues',
        badge: 'Motivation & Retention',
        description: 'Designed a competitive leaderboard that prioritizes consistency and mastery over raw volume. Features weekly league tiers (Bronze to Diamond Scholar), top 3 podium highlights, and persistent "My Rank" floating indicators.',
        features: [
          'Top 3 podium display with animated avatar rings and trophy insignias',
          'Sticky bottom dock showing current user position and points to next tier',
          'Weekly leagues with promotion and relegation excitement',
          'Collectible badges: "Derivation Master", "7-Day Streak", "Night Owl"'
        ],
        mockupType: 'tutoz-leaderboard'
      },
      {
        id: 'notebooks',
        title: '07 • Smart Digital Notebooks',
        tagline: 'Automated error logs, formula scrapbooks, and spaced-repetition revision',
        badge: 'Revision Bank',
        description: 'Replaced messy physical revision notebooks with an automated digital binder. When a student struggles with a doubt, Tutoz automatically catalogs the problem, identifies the underlying misconception, and schedules it for spaced review.',
        features: [
          'Auto-categorization by chapter, concept, and mistake type',
          'Spaced-repetition notification prompts for forgotten formulas',
          'Printable high-resolution PDF export for offline revision before exams',
          'Personal student annotations, voice notes, and sticky tags'
        ],
        mockupType: 'tutoz-notebooks'
      }
    ],
    learnings: [
      'Chunked Socratic steps outperform long AI answers: Students retain significantly more conceptual knowledge when forced to verify each logical step rather than reading an auto-generated wall of text.',
      'Camera precision builds trust: Adding the tactile zoom loupe and auto-contrast crop reduced formula recognition errors, drastically improving first-query satisfaction.',
      'Collaboration with IIT researchers validated that design and pedagogy must be intimately linked for educational AI tools.'
    ]
  },

  columsprout: {
    id: 'columsprout',
    title: 'Columsprout AI',
    tagline: 'Turning storefront conversations into confident purchases',
    subtitle: 'An AI commerce platform that gives D2C brands an on-site AI assistant and a merchant backoffice to deliver brand-aligned, real-time support and drive conversions.',
    category: 'B2B SaaS / eCommerce Storefront AI',
    role: 'Founding Product Designer',
    collaboration: 'Columsprout AI Executive & Engineering Team',
    timeline: '6 Months (0 to 1 Launch)',
    platform: 'Desktop Merchant Backoffice SaaS + Customer Storefront Widget',
    tools: ['Figma', 'FigJam', 'Miro'],
    liveUrl: 'https://columsprout.ai/',
    domain: 'columsprout.ai',
    heroTag: 'Founding Product Designer • 0-to-1 SaaS Platform',
    theme: {
      primary: '#423EC7',
      secondary: '#D6CFB6',
      accent: '#0F0410',
      brandGradient: 'from-[#423EC7] to-[#0F0410]',
      bgGradient: 'from-[#F6F5FF] via-white to-[#F9F8F6]',
      pillBg: 'bg-[#F6F5FF] text-[#423EC7] border-[#423EC7]/20',
      badgeBg: 'bg-[#F6F5FF] text-[#423EC7] border-[#423EC7]/20',
      cardBg: 'bg-[#F6F5FF]',
      buttonBg: 'bg-[#D6CFB6] hover:bg-[#CFC9A8]',
      buttonText: 'text-zinc-950',
      accentColor: 'text-[#423EC7]',
    },
    executiveSummary: `As Founding Product Designer at Columsprout AI, I owned end-to-end product design from Day 0. I established the foundational design system (color palette, typography, spacing tokens, and component architecture) and designed both sides of the product ecosystem: the high-performance Merchant Backoffice SaaS Web App and the reactive On-Site Storefront AI Widget deployed on client eCommerce storefronts. My responsibilities spanned user research, user journey mapping, wireframing, high-fidelity prototypes, merchant usability testing, and conversion optimization iterations.`,
    challenge: {
      title: 'The Challenge: Shopper Bounce Rates & Broken Chatbot Trust',
      description: 'Most first-time eCommerce visitors leave storefronts without purchasing because static FAQ pages and generic chatbots fail to offer proactive, contextual shopping guidance. When shoppers have urgent questions about sizing, ingredients, or bundle compatibility, generic bots offer sterile ticket forms while human support teams are offline or overwhelmed.',
      bullets: [
        'Massive cart abandonment: Shoppers bounce when specific product questions cannot be answered in real-time on product detail pages.',
        'Merchant skepticism: Store founders distrust chatbots because most bots hallucinate discounts or provide robotic, brand-damaging replies.',
        'Complex setup barriers: Existing enterprise tools require developer engineering time, taking weeks to configure product catalogs and tone rules.'
      ]
    },
    solution: {
      title: 'The Solution: Proactive Storefront AI + No-Code Merchant Setup',
      description: 'A 2-sided product solution: (1) An intelligent On-Site Storefront Widget that acts as an expert digital sales associate, proactively recommending SKUs and injecting items directly into checkout, and (2) An intuitive Merchant Backoffice Studio allowing brand owners to configure agent personas, sync Shopify catalogs, enforce discount guardrails, and audit real revenue attribution.',
      bullets: [
        'Merchant Backoffice Studio: 0-to-1 dashboard for persona tuning, guardrails, and Shopify catalog sync.',
        'On-Site Reactive Widget: Non-intrusive floating launcher with in-chat product cards and 1-tap cart handoff.',
        'Transparent Revenue Attribution: Direct tracking of conversions initiated and closed by the AI agent.',
        'Unified Support Inbox: Real-time shopper transcript auditing with instant 1-click human escalation.'
      ]
    },
    metrics: [
      { label: 'Assisted Buying', value: '1-Tap Cart', sub: 'Guides hesitant shoppers from product questions directly to checkout' },
      { label: 'Two-Sided Ecosystem', value: '0 → 1 Design', sub: 'Unified Merchant Studio and Storefront Conversational UI' },
      { label: 'Merchant Onboarding', value: 'No-Code', sub: 'Streamlined setup from Shopify connect to live brand-trained agent' },
      { label: 'Brand Safety', value: 'Guardrails', sub: 'Tone tuning & validation sandboxes keep replies on-brand' },
    ],
    personas: [
      {
        name: 'Elena Vance',
        role: 'Founder & Head of Growth, Modern D2C Apparel Brand',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        quote: "Our support inbox is flooded with 'What size fits a 5ft 8in runner?' questions while shoppers drop out of checkout. I need a proactive AI sales hire that sounds like our brand and closes the sale on the spot.",
        goals: [
          'Reduce checkout bounce on premium high-margin apparel SKUs',
          'Automate sizing and fabric care advice 24/7 without extra headcount',
          'Audit clear, unassailable ROI metrics showing revenue driven by AI'
        ],
        frustrations: [
          'Traditional chatbots look like ugly support tickets that hurt brand prestige',
          'Complicated AI prompt engineering interfaces that require software developers'
        ]
      },
      {
        name: 'Marcus Brody',
        role: 'First-Time Online Shopper (Ergonomic Home Office)',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
        quote: "I just need to know if this standing desk converter fits two 27-inch monitors. If I have to submit an email form and wait 24 hours, I'll just order from Amazon.",
        goals: [
          'Instant reassurance on product compatibility and warranty policies',
          'Frictionless checkout without disruptive full-screen popups'
        ],
        frustrations: [
          'Aggressive discount spin-wheels that block the product photos',
          'Nobody available to answer quick technical compatibility doubts'
        ]
      }
    ],
    userFlowSteps: [
      { step: '01', title: 'Catalog Connect', desc: 'Merchant links Shopify in 1-click; AI auto-ingests 2,400+ SKUs & policies' },
      { step: '02', title: 'Persona Tuning', desc: 'Merchant adjusts tone slider, max discount limits, and tests in live sandbox' },
      { step: '03', title: 'Proactive Trigger', desc: 'On-site widget detects shopper sizing hesitation and offers contextual help' },
      { step: '04', title: 'In-Chat Checkout', desc: 'Shopper selects size and adds item to cart directly within the chat bubble' }
    ],
    designSystem: {
      colors: [
        { name: 'Indigo Core 600', hex: '#4F46E5', role: 'Primary Brand & Active States', contrast: 'AAA on white' },
        { name: 'Slate Dark 900', hex: '#0F172A', role: 'Backoffice Navigation & Surface', contrast: 'AAA' },
        { name: 'Revenue Emerald 500', hex: '#10B981', role: 'Attributed Sales & Conversion Tags', contrast: 'AAA' },
        { name: 'Violet Spark 500', hex: '#8B5CF6', role: 'AI Suggestion Chips & Recommendations', contrast: 'AA' },
        { name: 'Soft Gray 50', hex: '#F8FAFC', role: 'Dashboard Canvas Surface', contrast: 'Base' }
      ],
      typography: {
        family: 'Plus Jakarta Sans (Headings/UI) & Geist Mono (Analytics/SKUs)',
        weights: ['Regular (400)', 'Medium (500)', 'SemiBold (600)', 'ExtraBold (800)'],
        notes: 'Strict vertical rhythm with high-contrast text tokens ensuring complex data tables remain effortlessly scannable by eCommerce founders.'
      },
      tokens: {
        spacing: 'Harmonic 4/8/12/16/24/32/48px spacing scale',
        radius: '8px input fields, 12px dashboard cards, 20px widget container, 9999px pill badges',
        widgetEngine: 'CSS variable injection enabling white-labeled widget embedding on any client storefront without CSS style bleed.'
      }
    },
    screens: [
      {
        id: 'backoffice-studio',
        title: '01 • Merchant Back-Office: Agent Studio',
        tagline: 'No-code agent configuration, brand personality & guardrail boundaries',
        badge: '0-to-1 SaaS Architecture',
        description: 'Designed the central studio where merchants configure their on-site AI agent. Features an interactive tone selector (Playful, Luxury, Direct), automated Shopify catalog synchronization, coupon safeguard limits, and a live side-by-side chat sandbox for immediate prompt testing.',
        features: [
          'Brand voice personality slider with instant preview sample answers',
          'Automated 1-click Shopify/WooCommerce catalog & inventory ingestion',
          'Strict guardrail limits: maximum discount percentage and forbidden claim rules',
          'Live interactive sandbox chat for testing seasonal campaign prompts'
        ],
        mockupType: 'columsprout-studio'
      },
      {
        id: 'storefront-widget',
        title: '02 • The On-Site Storefront Widget',
        tagline: 'Proactive AI sales consultant embedded on client eCommerce stores',
        badge: 'Customer-Facing UI',
        description: 'Engineered a sleek, responsive widget that discreetly floats on client storefronts. Triggers context-aware assistance when shoppers hesitate on product pages, renders rich SKU cards with variant selectors, and enables 1-tap cart injection directly within the chat conversation.',
        features: [
          'Floating launcher with subtle micro-animations and proactive intent notification pills',
          'Rich in-thread product recommendation cards with image carousel, sizing & stock tags',
          'Direct 1-tap "Add to Cart" and checkout redirect button right inside message bubbles',
          'Full white-label customizer: brand logo, primary colors, launcher avatar, and greeting'
        ],
        mockupType: 'columsprout-widget'
      },
      {
        id: 'analytics',
        title: '03 • Attribution & Conversion Analytics Suite',
        tagline: 'Proving ROI: Real-time assisted revenue, conversion rate lift, and drop-off diagnosis',
        badge: 'Merchant Growth Intelligence',
        description: 'Solved the eCommerce merchant skepticism hurdle by creating a crystal-clear revenue attribution dashboard. Tracks exactly which conversations led to sales, orders assisted by AI, most requested products, and unanswered shopper queries.',
        features: [
          'Total AI-Assisted Revenue KPI card with comparative non-AI baseline',
          'Interactive conversion funnel: Widget Impression → Chat Started → Add to Cart → Completed Sale',
          'Shopper query keyword cloud and inventory demand alerts',
          'One-click CSV report export and integration with Google Analytics 4 & Klaviyo'
        ],
        mockupType: 'columsprout-analytics'
      },
      {
        id: 'inbox',
        title: '04 • Live Conversations & Human Handoff',
        tagline: 'Real-time transcript inspection and seamless staff escalation',
        badge: 'Operational Oversight',
        description: 'Designed a unified support inbox where merchant customer care teams can monitor live shopper-AI dialogues, view automated sentiment scores, and take over any conversation with zero interruption to the shopper.',
        features: [
          'Real-time live typing indicators and shopper page context (current SKU being viewed)',
          'Automated sentiment classification: (Frustrated, Inquiring, High-Intent Buyer)',
          'One-click "Take Over Chat" button for frictionless AI-to-human transition',
          'Internal team notes and flagged answer verification workflow'
        ],
        mockupType: 'columsprout-inbox'
      }
    ],
    learnings: [
      'Proactive triggers beat passive chat buttons: Triggering a gentle sizing advice prompt after 15 seconds on a product page increased conversation start rate by over 3x.',
      'In-chat checkout eliminates drop-off: Allowing shoppers to select variants and add items to cart without leaving the conversation significantly reduces abandonment.',
      'Establishing a clean, token-driven design system early on allowed our engineering team to ship the merchant backoffice and storefront widget 2x faster.'
    ]
  },

  ceknpy: {
    id: 'ceknpy',
    title: 'College of Engineering Karunagappally',
    tagline: 'Official Institutional Campus Web Portal',
    subtitle: 'Institutional Campus Portal Redesign & Full-Stack Frontend Engineering (Govt. of Kerala / IHRD)',
    category: 'Higher Education & Institutional Web',
    role: 'Lead UI/UX Designer & Full-Stack Frontend Developer',
    collaboration: 'College of Engineering Karunagappally (IHRD, Govt. of Kerala)',
    timeline: '3 Months (Design & Full Production Development)',
    platform: 'Modern Responsive Web (Desktop, Tablet, Mobile)',
    tools: ['Figma', 'FigJam', 'Tailwind CSS', 'Vite / React', 'WCAG 2.2 AA Compliance'],
    liveUrl: 'https://ceknpy.vercel.app/',
    domain: 'ceknpy.vercel.app',
    heroTag: 'Designed in Figma • Fully Coded & Deployed',
    theme: {
      primary: '#16A34A',
      secondary: '#15803D',
      accent: '#0284C7',
      brandGradient: 'from-emerald-600 to-teal-700',
      bgGradient: 'from-emerald-50/70 via-white to-teal-50/30',
      pillBg: 'bg-emerald-100 text-emerald-800 border-emerald-200/80',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      cardBg: 'bg-[#F0FDF4]',
      buttonBg: 'bg-[#DCFCE7] hover:bg-[#BBF7D0]',
      buttonText: 'text-emerald-950',
      accentColor: 'text-emerald-600',
    },
    executiveSummary: `College of Engineering Karunagappally (CEK) is a premier state government engineering institution under IHRD, Govt. of Kerala. The previous institutional website was outdated, difficult to navigate on mobile devices, and cluttered with broken links. I owned the entire project from end to end: conceptualizing the brand design system in Figma (colors, typography, spacing, and component libraries), wireframing and prototyping all screens, and personally developing and deploying the full responsive web portal with lightning-fast load times and WCAG 2.2 AA accessibility.`,
    challenge: {
      title: 'The Challenge: Cluttered Legacy Government IA & Mobile Breakdown',
      description: 'Over 3,500 students, faculty, alumni, and corporate recruiters rely on the portal for examination notices, academic timetables, government tenders, and placement reports. The legacy website suffered from a convoluted menu hierarchy, unsearchable circulars buried in nested folders, and severe performance bottlenecks on regional 4G networks.',
      bullets: [
        'Unusable on mobile viewports: Over 75% of student traffic visited via smartphones, encountering horizontal scrollbars and unclickable links.',
        'Critical circulars lost: Important university notices and tender deadlines were buried beneath outdated promotional banners.',
        'Placement recruiters bounced: Corporate talent acquisition teams could not locate verified department stats or placement officer contacts.'
      ]
    },
    solution: {
      title: 'The Solution: Modern Accessible Architecture Built for Speed',
      description: 'A ground-up redesign and custom web development. Created a clean 4-tier Information Architecture, a dedicated real-time Notice & Tender Board, interactive departmental hubs showcasing research and laboratory facilities, and a streamlined Training & Placement showcase that attracts corporate recruiters.',
      bullets: [
        'Complete Figma Design System: Color tokens, typography, modular responsive components, and WCAG AA contrast.',
        'End-to-End Frontend Development: Clean React and Tailwind CSS implementation achieving sub-second load times.',
        'Centralized Notice & Tenders Drawer: Real-time category filtering (Exams, Tenders, Admissions, Careers).',
        'Departmental Showcase: Structured faculty directories, lab facilities, and KTU syllabus documents.'
      ]
    },
    metrics: [
      { label: 'Page Load Speed', value: '0.8s', sub: '92% reduction from previous legacy server load time' },
      { label: 'Mobile Responsiveness', value: '100%', sub: 'Pixel-perfect across all mobile and tablet viewports' },
      { label: 'Accessibility Standard', value: 'WCAG 2.2 AA', sub: 'Audited high-contrast text, focus states, and aria labels' },
      { label: 'Recruiter Inquiries', value: '+65%', sub: 'Increase in campus recruitment outreach & brochure downloads' },
    ],
    personas: [
      {
        name: 'Ananya Pillai',
        role: '3rd Year B.Tech Computer Science Student',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
        quote: "During exam week, the old college site would crash or bury timetable circulars in endless subfolders. I need to check college updates on my phone while traveling to campus.",
        goals: [
          'Quick access to university examination notifications and hall ticket dates',
          'Download semester course schemes and lab manuals on mobile without broken links'
        ],
        frustrations: [
          'PDF download links that failed on mobile browsers',
          'No search bar to find past semester question papers and circulars'
        ]
      },
      {
        name: 'Rajesh Varma',
        role: 'Senior Campus Talent Acquisition Lead, Tech Mahindra',
        avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
        quote: "When shortlisting colleges in Kerala, I need to evaluate student intake statistics, lab facilities, and contact the Placement Cell in under 2 minutes.",
        goals: [
          'Download official campus placement brochure and past placement package statistics',
          'One-click direct contact with the Training & Placement Officer (TPO)'
        ],
        frustrations: [
          'Outdated faculty directories with missing contact details',
          'Unprofessional web aesthetics that cast doubt on institutional quality'
        ]
      }
    ],
    userFlowSteps: [
      { step: '01', title: 'Notice Discovery', desc: 'Homepage banner ticker surfaces urgent examination notices instantly' },
      { step: '02', title: 'Category Filtering', desc: 'Filter archive by Academics, Tenders, Admissions, or Placement records' },
      { step: '03', title: 'In-Browser Preview', desc: 'Direct PDF viewer allows circular inspection without forced downloads' },
      { step: '04', title: 'Department Access', desc: 'Explore faculty research publications, lab infrastructure, and syllabus' }
    ],
    designSystem: {
      colors: [
        { name: 'Institutional Emerald 600', hex: '#16A34A', role: 'Official Institutional Primary', contrast: 'AAA on white' },
        { name: 'Navy Trust 900', hex: '#0F172A', role: 'Headings & Government Badges', contrast: 'AAA' },
        { name: 'Academic Sky 500', hex: '#0284C7', role: 'Links, Placements & Student Portals', contrast: 'AAA' },
        { name: 'Alert Amber 500', hex: '#F59E0B', role: 'Urgent Circulars & Tender Deadlines', contrast: 'AA' },
        { name: 'Campus White 50', hex: '#F8FAFC', role: 'Surface Backgrounds', contrast: 'Base' }
      ],
      typography: {
        family: 'Inter / Plus Jakarta Sans',
        weights: ['Regular (400)', 'Medium (500)', 'SemiBold (600)', 'Bold (700)'],
        notes: 'High readability body font paired with crisp tabular numbers for placement percentage tables and semester exam timetables.'
      },
      tokens: {
        spacing: 'Standard 4/8/16/24/32/48px spatial rhythm',
        radius: '8px cards, 6px buttons, 9999px notice category tags',
        accessibility: 'Tested with Lighthouse (98/100 performance, 100/100 accessibility) and keyboard navigation focus rings.'
      }
    },
    screens: [
      {
        id: 'portal-home',
        title: '01 • Institutional Home & Live Announcements',
        tagline: 'Balancing government prestige, accreditation proofs, and daily student utility',
        badge: 'Design + Full-Stack Dev',
        description: 'Designed and coded a commanding homepage featuring high-definition campus imagery, a live urgent announcements ticker, quick-access portal shortcuts for students and faculty, and prominent NBA/AICTE accreditation proofs.',
        features: [
          'Dynamic urgent announcements ticker with category tags (Exam, Tender, Holiday)',
          '1-Click quick action bar: Student Portal, Fee Payment, Exam Results, Admissions',
          'Interactive statistics counter: Campus area, university ranks, faculty strength',
          'Responsive hamburger menu with accessible full-screen navigation drawer'
        ],
        mockupType: 'cek-home'
      },
      {
        id: 'notices-tenders',
        title: '02 • Centralized Notice Board & Government Tenders',
        tagline: 'Instant category filtering, keyword search, and in-browser PDF previews',
        badge: 'Information Architecture',
        description: 'Transformed the legacy chaos into an organized administrative clearinghouse. Stakeholders can filter notices by department or date, search keywords, and preview official circulars without mandatory downloads.',
        features: [
          'Tabbed category filters: All, Academics, Tenders & Purchases, Placement, General',
          'Direct in-browser PDF viewer modal with download and share actions',
          'Official tender reference codes and closing deadline countdown badges',
          'Archival search system spanning past academic calendars and circulars'
        ],
        mockupType: 'cek-notices'
      },
      {
        id: 'departments',
        title: '03 • Academic Departments & Faculty Showcase',
        tagline: 'Structured curriculum mapping, lab facilities, and research directories',
        badge: 'Component Architecture',
        description: 'Created standardized, elegant templates for Computer Science, Electronics & Communication, Electrical, and Mechanical Engineering departments. Highlights faculty research, laboratory photos, and syllabus downloads.',
        features: [
          'Faculty profile cards with research specializations, qualifications, and emails',
          'Virtual laboratory facility gallery with specialized equipment specs',
          'Direct KTU curriculum download links organized by academic semester',
          'Departmental student associations, hackathons, and technical event logs'
        ],
        mockupType: 'cek-departments'
      }
    ],
    learnings: [
      'Designing with engineering constraints in mind yields pixel-perfect implementations: Being both the Figma designer and the frontend developer ensured 100% fidelity with zero design debt.',
      'Information Architecture is paramount for public institutions: Reducing navigation depth drastically increases task completion speed for students.',
      'Accessibility isn’t optional: Designing for WCAG 2.2 AA made the portal accessible for low-vision students and reliable even on entry-level mobile devices.'
    ]
  },

  mkskab: {
    id: 'mkskab',
    title: 'MK SKAB General Constructions',
    tagline: 'Civil Engineering, Heavy Equipment & Contracting KSA',
    subtitle: 'Corporate B2B Web Presence, Heavy Machinery Fleet & Contracting Platform in Saudi Arabia',
    category: 'Heavy Engineering & Industrial Contracting',
    role: 'UI/UX Product Designer & Web Developer',
    collaboration: 'MK SKAB General Constructions Executive Board (Riyadh, Saudi Arabia)',
    timeline: '2.5 Months (Design & Full Production Development)',
    platform: 'Modern B2B Corporate Web (Desktop & Mobile Optimized)',
    tools: ['Figma', 'FigJam', 'Tailwind CSS', 'React', 'B2B RFQ Funnel Optimization'],
    liveUrl: 'https://www.mkskab.com/',
    domain: 'mkskab.com',
    heroTag: 'Designed in Figma • Fully Coded & Deployed',
    theme: {
      primary: '#0A2643',
      secondary: '#103B66',
      accent: '#F9B706',
      brandGradient: 'from-[#0A2643] to-[#103B66]',
      bgGradient: 'from-[#F3F8FD] via-white to-[#F8FAFC]',
      pillBg: 'bg-[#FEF3C6] text-[#0A2643] border-[#FEE685]',
      badgeBg: 'bg-[#F3F8FD] text-[#0A2643] border-[#2D87D9]/30',
      cardBg: 'bg-[#F8FAFC]',
      buttonBg: 'bg-[#F9B706] hover:bg-[#D89B05]',
      buttonText: 'text-[#0A2643]',
      accentColor: 'text-[#D89B05]',
    },
    executiveSummary: `MK SKAB General Constructions is a leading industrial engineering, contracting, and heavy equipment rental conglomerate headquartered in Riyadh, Saudi Arabia. High-value multi-million Riyal infrastructure tenders (including Saudi Vision 2030 projects) demand absolute trust, technical equipment clarity, and instant procurement communication. I handled the complete project lifecycle: designing the B2B brand experience and component system in Figma (colors, typography, spacings, lo-fi wireframes, and hi-fi prototypes) and developing the entire production website with an optimized machinery catalog and RFQ lead generation funnel.`,
    challenge: {
      title: 'The Challenge: High-Stakes B2B Procurement & Fleet Opacity',
      description: 'Major EPC contractors and project directors across Saudi Arabia require certified heavy machinery (hydraulic mobile cranes, excavators, crusher units) on tight turnarounds. MK SKAB’s former digital presence failed to showcase the actual scale of their machinery fleet or their 12 distinct industrial divisions, causing prospective enterprise clients to rely on slow offline phone calls.',
      bullets: [
        'Lack of technical fleet visibility: Procurement managers could not verify machine tonnage, boom lengths, or safety certifications online.',
        'High-friction RFQ flow: No structured quotation request mechanism, leading to lost commercial leads during large infrastructure tender phases.',
        'Sub-optimal corporate credibility: Needed an international-grade digital presence matching Saudi Vision 2030 infrastructure standards.'
      ]
    },
    solution: {
      title: 'The Solution: Industrial Authority Platform with 1-Click RFQ Funnel',
      description: 'Designed and developed an authoritative B2B corporate platform: an interactive, filterable Heavy Equipment Fleet Showroom with downloadable technical specification sheets, a structured showcase of all 12 industrial service divisions, and an instant Request-for-Quote (RFQ) dispatch workflow connecting directly to operations.',
      bullets: [
        'End-to-End Design & Development: Complete Figma UI/UX system and pixel-perfect responsive web development.',
        'Heavy Equipment Fleet Catalog: Filterable machinery directory with specifications, capacities, and instant inquiry modals.',
        '12 Industrial Service Divisions: Clear service architecture covering Civil Contracting, Hydraulic Maintenance, Heat Exchangers, and Crushers.',
        'Direct Commercial Conversion: Direct WhatsApp operations hotline and pre-filled RFQ lead capture forms.'
      ]
    },
    metrics: [
      { label: 'Commercial RFQ Inquiries', value: '+82%', sub: 'Increase in qualified machine rental quote requests' },
      { label: 'Fleet Spec Engagement', value: '4.8 mins', sub: 'Average time spent reviewing machinery capacities' },
      { label: 'Regional Reach', value: 'KSA & GCC', sub: 'High engagement across Riyadh, Jeddah, and Eastern Province' },
      { label: 'Mobile Performance', value: '< 1s', sub: 'Engineered for field engineers browsing on construction job sites' },
    ],
    personas: [
      {
        name: 'Tariq Al-Mansoor',
        role: 'Procurement Director, Giga-Project EPC Consortium',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
        quote: "We require 14 heavy mobile boom cranes and hydraulic excavators for a pipeline expansion in the Eastern Province. I need load charts, safety certificates, and a quote within 24 hours.",
        goals: [
          'Quickly verify fleet availability, tonnages, and certified safety compliance',
          'Instant direct communication with operations dispatch via WhatsApp & official RFQ form'
        ],
        frustrations: [
          'Construction websites without clear technical specifications or crane boom lengths',
          'Slow email inquiry forms that take days to respond'
        ]
      },
      {
        name: 'Fahad Al-Harbi',
        role: 'Plant Maintenance Lead, Petrochemical Refinery',
        avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
        quote: "Our petrochemical facility needs emergency heat exchanger tube bundle cleaning and hydraulic valve overhaul during scheduled plant shutdown.",
        goals: [
          'Verify industrial maintenance capabilities and past refinery shutdown experience',
          'Review health, safety, and environmental (HSE) certifications'
        ],
        frustrations: [
          'Generic contracting sites that do not specify specialized hydraulic/boiler division capabilities'
        ]
      }
    ],
    userFlowSteps: [
      { step: '01', title: 'Fleet Discovery', desc: 'Procurement officer browses cranes, excavators, and earthmovers by tonnage' },
      { step: '02', title: 'Spec Verification', desc: 'Inspects boom reach, engine rating, and certified Aramco safety approvals' },
      { step: '03', title: '1-Click RFQ', desc: 'Pre-filled inquiry modal captures rental dates, site location, and requirements' },
      { step: '04', title: 'Direct Dispatch', desc: 'Connects directly with Riyadh operations dispatch team via WhatsApp or call' }
    ],
    designSystem: {
      colors: [
        { name: 'Industrial Amber 600', hex: '#B45309', role: 'Heavy Machinery Core Brand', contrast: 'AAA on white' },
        { name: 'Charcoal Steel 900', hex: '#18181B', role: 'High-Authority Dark Headers & Cards', contrast: 'AAA' },
        { name: 'Gold Precision 500', hex: '#D97706', role: 'Accent Highlights & Badges', contrast: 'AA' },
        { name: 'Safety Yellow 400', hex: '#FACC15', role: 'Equipment Badges & Alert Tags', contrast: 'AA' },
        { name: 'Warm Cream 50', hex: '#FFFBEB', role: 'Light Surface Tints', contrast: 'Base' }
      ],
      typography: {
        family: 'Plus Jakarta Sans (Modern B2B Corporate)',
        weights: ['Medium (500)', 'SemiBold (600)', 'Bold (700)', 'Black (900)'],
        notes: 'Bold, industrial typography communicating stability, heavy engineering prowess, and corporate reliability.'
      },
      tokens: {
        spacing: 'Robust 8/16/24/32/48/64px architectural rhythm',
        radius: '10px machinery cards, 8px inquiry inputs, 9999px specification pills',
        performance: 'Optimized next-generation responsive images ensuring heavy fleet photos load instantaneously even on desert mobile networks.'
      }
    },
    screens: [
      {
        id: 'corporate-home',
        title: '01 • B2B Authority Homepage & Value Pillars',
        tagline: 'High-impact corporate presence commanding authority across Saudi Arabia',
        badge: 'Design + Full-Stack Dev',
        description: 'Designed and developed a corporate hero section communicating engineering excellence, safety certifications, and Saudi Vision 2030 alignment. Integrates direct dispatch hotlines, Riyadh headquarters presence, and key capabilities.',
        features: [
          'High-contrast industrial aesthetics with warm gold, amber, and charcoal accents',
          'Direct WhatsApp operations dispatch and "Get a Quote" CTAs in persistent top bar',
          'Safety First, Quality Assured, On-Time Delivery value proof pillars',
          'Comprehensive overview of infrastructure projects across the Kingdom'
        ],
        mockupType: 'mkskab-home'
      },
      {
        id: 'fleet-catalog',
        title: '02 • Heavy Equipment Rental Fleet Showroom',
        tagline: 'Filterable machinery specifications, capacities, and 1-click RFQ dispatch',
        badge: 'Core Commercial Funnel',
        description: 'Constructed an interactive machinery catalog allowing procurement heads to filter cranes, excavators, wheel loaders, forklifts, and asphalt pavers by tonnage and boom length, complete with instant quote inquiry modals.',
        features: [
          'Category filtering: Lifting Cranes, Earthmoving, Road Machinery, Power Generators',
          'Detailed specification cards: Max tonnage, boom reach, engine rating, and certified status',
          'Pre-filled "Inquire About This Machine" RFQ modal reducing quotation friction',
          'Instant WhatsApp machinery reservation shortcut'
        ],
        mockupType: 'mkskab-fleet'
      },
      {
        id: 'industrial-divisions',
        title: '03 • 12 Industrial Capabilities Architecture',
        tagline: 'Showcasing comprehensive end-to-end industrial services and maintenance',
        badge: 'Service Architecture',
        description: 'Structured their 12 specialized engineering divisions—including Civil Contracting, Hydraulic/Pneumatic Maintenance, Heat Exchangers & Boilers, Manpower Solutions, and Crusher Materials.',
        features: [
          'Interactive 12-division capability grid with detailed operational scopes',
          'Turnaround and shutdown maintenance service guarantees',
          'Downloadable corporate capability profile brochure (PDF)',
          'Dedicated inquiry pathways for international infrastructure joint-ventures'
        ],
        mockupType: 'mkskab-services'
      }
    ],
    learnings: [
      'B2B clients value technical specifications over marketing fluff: Providing crane load capacities and tonnage metrics on the card face significantly accelerates RFQ conversions.',
      'Direct dispatch channels convert enterprise leads faster: Combining standard RFP email forms with direct Saudi WhatsApp operations hotlines generated rapid leasing inquiries.',
      'Handling both Figma design and full-stack web development ensured complete fidelity with industrial safety and corporate branding guidelines.'
    ]
  }
};
