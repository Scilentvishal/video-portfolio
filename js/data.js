/**
 * ==========================================================================
 * DATA REPOSITORY
 * Dynamic data structures for Projects, Services, Equipment, Process,
 * Testimonials, FAQs, and Social Showcase.
 * ==========================================================================
 */

// Filter Categories
const projectCategories = [
  { id: "all", label: "ALL" },
  { id: "weddings", label: "WEDDINGS" },
  { id: "events", label: "EVENTS" },
  { id: "brands", label: "BRANDS" },
  { id: "corporate", label: "CORPORATE" },
  { id: "product", label: "PRODUCT" },
  { id: "fashion", label: "FASHION" },
  { id: "social", label: "SOCIAL" },
  { id: "drone", label: "DRONE" }
];

// Portfolio Projects with Asymmetric Layout Weights & Rich Metadata
const projects = [
  {
    id: "proj-1",
    title: "An Evening to Remember",
    subtitle: "Rohan & Meera's Royal Palace Union",
    category: "weddings",
    categoryLabel: "Wedding Film",
    location: "Udaipur, Rajasthan",
    year: "2026",
    duration: "4:30 min",
    aspect: "landscape-large", // hero highlight in asymmetric grid
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-posing-in-a-field-at-sunset-41472-large.mp4",
    description: "A three-day celebration capturing candlelit palace corridors, royal courtyard dances, and intimate heartfelt vows under the starlit lake.",
    featured: true
  },
  {
    id: "proj-2",
    title: "Made for Movement",
    subtitle: "Aether Performance Apparel Campaign",
    category: "brands",
    categoryLabel: "Brand Film",
    location: "Leh Ladakh",
    year: "2026",
    duration: "1:45 min",
    aspect: "portrait-tall",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-athlete-running-along-a-mountain-road-42777-large.mp4",
    description: "High-octane pacing, sound design, and anamorphic lens textures capturing raw human endurance at 14,000 feet.",
    featured: true
  },
  {
    id: "proj-3",
    title: "Form in Motion",
    subtitle: "Chronos Swiss Horology Showcase",
    category: "product",
    categoryLabel: "Product Film",
    location: "Studio 9, Mumbai",
    year: "2025",
    duration: "0:60 min",
    aspect: "landscape-standard",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-and-adjusting-a-luxury-watch-41804-large.mp4",
    description: "Macro probe lens cinematography revealing the intricate mechanics, titanium bevels, and sapphire reflections of haute horlogerie.",
    featured: true
  },
  {
    id: "proj-4",
    title: "Moments in Motion",
    subtitle: "Echoes Global Electronic Music Festival",
    category: "events",
    categoryLabel: "Event Film",
    location: "Goa, India",
    year: "2026",
    duration: "2:15 min",
    aspect: "landscape-standard",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-crowd-at-a-music-festival-dancing-with-lights-42999-large.mp4",
    description: "Multicam stage coverage with synchronized strobe light tracking, low-light cinema sensor fidelity, and dynamic crowd immersion.",
    featured: true
  },
  {
    id: "proj-5",
    title: "Before Forever",
    subtitle: "Kabir & Tara — Coastal Pre-Wedding Odyssey",
    category: "weddings",
    categoryLabel: "Pre-Wedding Film",
    location: "Alibaug Coastline",
    year: "2025",
    duration: "3:10 min",
    aspect: "portrait-tall",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-couple-walking-along-the-beach-at-sunset-41485-large.mp4",
    description: "Sun-drenched anamorphic flares, golden hour ocean reflections, and poetic voiceover narrating their decade-long journey.",
    featured: false
  },
  {
    id: "proj-6",
    title: "The Horizon Scale",
    subtitle: "Western Ghats Aerial Expedition",
    category: "drone",
    categoryLabel: "Drone Cinematography",
    location: "Munnar, Kerala",
    year: "2026",
    duration: "1:30 min",
    aspect: "landscape-wide",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-fog-covered-mountains-at-sunrise-41712-large.mp4",
    description: "Sweeping FPV and heavy-lift cinema drone passes carving through mist-shrouded canopy ridges and emerald valleys.",
    featured: true
  },
  {
    id: "proj-7",
    title: "Monochrome Minimal",
    subtitle: "Noir Autumn Haute Couture",
    category: "fashion",
    categoryLabel: "Fashion Editorial",
    location: "New Delhi",
    year: "2026",
    duration: "1:15 min",
    aspect: "portrait-tall",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-model-posing-in-a-studio-with-dramatic-lighting-42468-large.mp4",
    description: "Stylized chiaroscuro lighting, slow-motion fabric draping, and punchy contemporary electronic score.",
    featured: false
  },
  {
    id: "proj-8",
    title: "Origins: The Vision",
    subtitle: "Starlight Fintech Global Keynote & Culture",
    category: "corporate",
    categoryLabel: "Corporate Film",
    location: "Bengaluru",
    year: "2025",
    duration: "3:40 min",
    aspect: "landscape-standard",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-business-people-meeting-in-a-modern-office-42795-large.mp4",
    description: "Executive narrative interviews, cinematic b-roll of engineering labs, and clear investor-facing visual storytelling.",
    featured: false
  },
  {
    id: "proj-9",
    title: "Velocity & Pulse",
    subtitle: "Hyper-Visual 9:16 Social Campaign",
    category: "social",
    categoryLabel: "Social Content",
    location: "Mumbai",
    year: "2026",
    duration: "0:30 min",
    aspect: "portrait-tall",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-dancing-in-front-of-neon-lights-42998-large.mp4",
    description: "High-retention rhythmic cuts, custom sound micro-beats, and vibrant color grading engineered for mobile feeds.",
    featured: false
  }
];

// Editorial Services (Requirement 11)
const services = [
  {
    number: "01",
    title: "WEDDING FILMS",
    tagline: "Atmospheric & Emotional",
    description: "Emotional, cinematic wedding films that preserve the atmosphere, people, and timeless moments of your celebration with unscripted grace.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Full Feature Film (15-25m)", "Cinematic Teaser (60s)", "Speeches & Ceremony Edit", "4K HDR Master Files"]
  },
  {
    number: "02",
    title: "EVENT VIDEOGRAPHY",
    tagline: "Energy & Coverage",
    description: "Professional coverage for major conferences, product launches, VIP celebrations, cultural festivals, and live multi-cam events.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Highlight Aftermovie", "Keynote Recordings", "Same-Day Social Edits", "Multi-Angle Raw Footage"]
  },
  {
    number: "03",
    title: "BRAND FILMS",
    tagline: "Identity & Narrative",
    description: "Compelling visual stories that communicate your brand philosophy, founders' vision, and emotional connection with your audience.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Hero Brand Anthem", "Founder Documentary", "Cutdowns (30s/15s)", "Cinema Color Master"]
  },
  {
    number: "04",
    title: "CORPORATE VIDEOGRAPHY",
    tagline: "Authority & Clarity",
    description: "Elevated corporate films, executive interviews, internal culture showcases, and investor pitch reels tailored for global leadership.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Executive Interviews", "Case Study Mini-Docs", "Annual Impact Reels", "Subtitled Multi-Language Formats"]
  },
  {
    number: "05",
    title: "PRODUCT VIDEOGRAPHY",
    tagline: "Precision & Aesthetics",
    description: "Cinematic product visuals utilizing motorized macro motion control, creative studio lighting, and high-framerate liquid physics.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
    deliverables: ["360° Studio Motion", "Macro Detail Shots", "E-commerce Hero Loops", "VFX & Clean Background Plates"]
  },
  {
    number: "06",
    title: "SOCIAL MEDIA CONTENT",
    tagline: "Retention & Impact",
    description: "Short-form video assets engineered specifically for Instagram Reels, TikTok, and YouTube Shorts that hook attention in the first second.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Vertical 9:16 Batches", "Trend-Aligned Audio Rhythms", "Dynamic Captions", "Cover Thumbnail Designs"]
  },
  {
    number: "07",
    title: "PRE-WEDDING FILMS",
    tagline: "Intimate & Poetic",
    description: "Cinematic couple portraits and narrative short films captured across meaningful locations, from heritage ruins to remote coastal beaches.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Narrative Love Story (3-5m)", "Save-the-Date Teaser", "Audio Voiceover Storytelling", "High-Res Poster Frames"]
  },
  {
    number: "08",
    title: "FASHION & EDITORIAL",
    tagline: "Style & Movement",
    description: "Stylized visual content for fashion designers, luxury apparel labels, models, lookbooks, and high-concept creative campaigns.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Campaign Fashion Films", "Lookbook Behind-the-Scenes", "Social Cut-Downs", "Editorial Color Grades"]
  },
  {
    number: "09",
    title: "DRONE CINEMATOGRAPHY",
    tagline: "Scale & Perspective",
    description: "Dynamic aerial cinematography licensed by certified pilots, adding breathtaking scale, sweeping vistas, and cinematic altitude to every production.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Up to 5.4K ProRes Aerials", "FPV Acrobatic Tracking", "Full DGCA Flight Compliance", "Raw Log Aerial Footage"]
  },
  {
    number: "10",
    title: "MUSIC VIDEOS",
    tagline: "Rhythm & Vision",
    description: "Creative visual storytelling built around music, artist performance, atmosphere, synchronized choreography, and lighting art.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
    deliverables: ["Official Music Video Master", "Lyric Video Adaptation", "Short Promo Snippets", "DCP Cinema Format"]
  }
];

// Visual Principles (Requirement 12)
const visualPrinciples = [
  {
    number: "01",
    title: "Story",
    description: "Every frame must serve a purpose. We look beyond surface aesthetics to understand the emotional core of what is unfolding.",
    quote: "Technique is nothing without intent."
  },
  {
    number: "02",
    title: "Composition",
    description: "Intentional framing, leading lines, and disciplined negative space guide the viewer's eye exactly where emotion lives.",
    quote: "Geometry dictates feeling."
  },
  {
    number: "03",
    title: "Movement",
    description: "Camera motion is never accidental. From kinetic handheld energy to glassy smooth dolly tracks, motion amplifies rhythm.",
    quote: "Pacing is the heartbeat of cinema."
  },
  {
    number: "04",
    title: "Emotion",
    description: "Light, color grading, and organic sound design come together to evoke genuine chills rather than manufactured melodrama.",
    quote: "Memories are felt, not just seen."
  }
];

// Visual Timeline / Process (Requirement 17)
const processSteps = [
  {
    step: "01",
    title: "DISCOVER",
    subtitle: "Understanding Your Vision",
    description: "We begin with an in-depth creative discovery call to align on your vision, moodboards, audience, tone, and timeline."
  },
  {
    step: "02",
    title: "PLAN",
    subtitle: "Shot Lists & Logistics",
    description: "Crafting structured shot lists, lighting plans, location scouting, crew coordination, and scheduling down to golden hour windows."
  },
  {
    step: "03",
    title: "SHOOT",
    subtitle: "Cinema Production",
    description: "Executing on-site with high-end cinema sensors, calibrated lighting rigs, wireless audio, and dedicated aerial systems."
  },
  {
    step: "04",
    title: "EDIT",
    subtitle: "Crafting the Narrative",
    description: "Assembly, rhythm editing, custom sound design, licensed orchestral/electronic score licensing, and meticulous DaVinci color grading."
  },
  {
    step: "05",
    title: "DELIVER",
    subtitle: "Master File Handoff",
    description: "Delivery of 4K master ProRes and web-optimized deliverables, horizontal & vertical formats, and archived raw assets."
  }
];

// Equipment Section (Requirement 18) - Configurable & Authentic
const equipmentCategories = [
  {
    category: "CINEMA CAMERAS",
    items: [
      { name: "Sony FX6 Cinema Line", spec: "Full-Frame 4K 120fps / 15+ Stops Dynamic Range" },
      { name: "Sony FX3 Rigged Cage", spec: "Dual Native ISO / Compact Gimbal A-Cam" },
      { name: "Blackmagic Cinema 6K", spec: "12-bit Blackmagic RAW / Film Color Science" }
    ]
  },
  {
    category: "LENSES & GLASS",
    items: [
      { name: "DZOFilm Vespis Cine Primes", spec: "T2.1 (25mm, 35mm, 50mm, 75mm, 100mm)" },
      { name: "Sony G Master Zooms", spec: "16-35mm, 24-70mm, 70-200mm f/2.8 GM II" },
      { name: "Sirui Anamorphic 1.6x", spec: "Cinematic Horizontal Blue Flare & Oval Bokeh" },
      { name: "Laowa 24mm Probe Lens", spec: "f/14 2x Macro Waterproof Tube" }
    ]
  },
  {
    category: "AERIAL & DRONE",
    items: [
      { name: "DJI Inspire 3 / Mavic 3 Pro Cine", spec: "Apple ProRes 422 HQ / Triple Camera Array" },
      { name: "Custom 5-inch Cinewhoop FPV", spec: "Smooth High-Speed Indoor & Proximity Flight" }
    ]
  },
  {
    category: "LIGHTING & GRIP",
    items: [
      { name: "Aputure 600d Pro & 300x Point Source", spec: "Bowens Mount Modifiers / Light Dome 150" },
      { name: "Nanlite Pavotube II 30X RGB Tubes", spec: "Pixel Effects & Wireless DMX Control" },
      { name: "Matthews C-Stands & Diffusion Scrims", spec: "8x8 Silk, Solid Flags & Floppies" }
    ]
  },
  {
    category: "AUDIO & SOUND DESIGN",
    items: [
      { name: "Sennheiser MKH 416 Boom Mic", spec: "Industry Standard Film Dialogue Shotgun" },
      { name: "RØDE Wireless PRO System", spec: "32-bit Float Internal Backup Recording" },
      { name: "Sound Devices MixPre-6 II", spec: "Ultra-Low Noise Kashmir Preamps" }
    ]
  },
  {
    category: "STABILIZATION & RIGGING",
    items: [
      { name: "DJI RS 3 Pro Gimbal + LiDAR Focus", spec: "Automated Lens Motors & Active Tracking" },
      { name: "Tilta Hydra Alien Car Mount", spec: "Shock Absorbing Vehicle Arm System" },
      { name: "Dana Dolly Slider System", spec: "Ultra-Smooth Cinematic Track Glides" }
    ]
  }
];

// Testimonials (Requirement 20)
const testimonials = [
  {
    quote: "From the first conversation to the final film, everything felt effortless. Arjun and his team captured fleeting moments during our Udaipur wedding that we didn't even realize were happening. Watching the film still brings tears to our eyes.",
    name: "Meera & Rohan Singhania",
    project: "Palace Wedding Film",
    location: "Udaipur & Mumbai",
    rating: 5
  },
  {
    quote: "AURA CINEMA delivered our international brand campaign on a grueling 4-day mountain schedule. The visual texture, pacing, and sound design elevated our athletic line far beyond our expectations. Direct conversions jumped 42% on launch.",
    name: "Vikramaditya Roy",
    project: "Brand Director, Aether Athletics",
    location: "Bengaluru",
    rating: 5
  },
  {
    quote: "The drone footage and low-light concert coverage from our multi-day music festival were phenomenal. They operated with absolute discretion in high-stress live environments without ever missing a beat.",
    name: "Natasha Cooper",
    project: "Festival Producer, Echoes Goa",
    location: "Goa",
    rating: 5
  },
  {
    quote: "Working with Arjun is working with a true visual artist. His understanding of lighting, glass, and story pacing completely revolutionized our product films. He is our permanent go-to Director of Photography.",
    name: "Kabir Mehta",
    project: "Founder, Chronos Timepieces",
    location: "Mumbai",
    rating: 5
  }
];

// Instagram / Social Showcase (Requirement 22)
const socialPosts = [
  {
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop",
    caption: "Golden hour hues over Udaipur lake. BTS with the FX6.",
    likes: "1.8k",
    link: "https://instagram.com"
  },
  {
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
    caption: "Sub-zero filming in Ladakh at 14,000ft. Pure grit.",
    likes: "2.4k",
    link: "https://instagram.com"
  },
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
    caption: "Macro probe lens reflections on titanium horology.",
    likes: "940",
    link: "https://instagram.com"
  },
  {
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
    caption: "Mist-covered ridge line at 6am with the Inspire 3.",
    likes: "3.1k",
    link: "https://instagram.com"
  },
  {
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600&auto=format&fit=crop",
    caption: "When the strobe lights match the bass drop. Live in Goa.",
    likes: "1.5k",
    link: "https://instagram.com"
  },
  {
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
    caption: "Studio chiaroscuro lighting test with anamorphic flares.",
    likes: "2.0k",
    link: "https://instagram.com"
  }
];

// FAQs (Requirement 23)
const faqs = [
  {
    question: "Do you travel for shoots?",
    answer: "Yes, absolutely. We are based in Mumbai, India, but travel worldwide for destination weddings, international brand shoots, and documentary productions. Travel, accommodation, and logistics are transparently itemized in our production proposal."
  },
  {
    question: "How far in advance should I book?",
    answer: "For wedding films, we recommend booking 6 to 12 months in advance as peak wedding season dates fill up quickly. For commercial, corporate, and brand productions, we typically require 2 to 4 weeks for pre-production and concept development."
  },
  {
    question: "Do you provide drone coverage?",
    answer: "Yes, we have licensed DGCA-compliant cinema drone pilots equipped with DJI Inspire and heavy-lift FPV systems. All aerial operations comply with local airspace regulations, safety protocols, and necessary permits."
  },
  {
    question: "Do you provide edited reels and vertical social cuts?",
    answer: "Yes! Every standard package includes tailored 9:16 vertical reels and cinematic teasers engineered specifically for Instagram Reels, YouTube Shorts, and social marketing alongside the main horizontal 4K masters."
  },
  {
    question: "Do you provide raw footage?",
    answer: "We offer all unedited raw cinema files and audio tracks upon request as an add-on delivery on encrypted hard drives or high-speed cloud archives for archival and agency post-production purposes."
  },
  {
    question: "How long does delivery take?",
    answer: "Our turnaround time is typically 48 to 72 hours for social teasers and same-day highlights. Full-length wedding films and commercial color masters are delivered within 4 to 8 weeks, ensuring meticulous color grading, audio mixing, and narrative polish."
  },
  {
    question: "Do you cover destination weddings?",
    answer: "Yes, destination weddings are one of our core specializations. We have filmed celebrations across Rajasthan, Goa, Kerala, Italy, Dubai, Thailand, and beyond with complete autonomous crew packages."
  },
  {
    question: "How do I book a shoot?",
    answer: "You can send us a message directly via our website contact form or click any WhatsApp button to initiate a chat. We'll discuss your dates, creative vision, and deliver a tailored quotation within 24 hours."
  }
];

// Export to window
if (typeof window !== "undefined") {
  window.portfolioData = {
    categories: projectCategories,
    projects: projects,
    services: services,
    principles: visualPrinciples,
    process: processSteps,
    equipment: equipmentCategories,
    testimonials: testimonials,
    socialPosts: socialPosts,
    faqs: faqs
  };
}
