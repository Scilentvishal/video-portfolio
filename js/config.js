/**
 * ==========================================================================
 * SITE CONFIGURATION
 * Edit all business details, contact info, social links & metadata here.
 * ==========================================================================
 */
const siteConfig = {
  name: "Arjun Verma",
  businessName: "AURA CINEMA",
  title: "Director of Photography & Cinematographer",
  tagline: "Videography • Cinematography • Visual Storytelling",
  location: "Mumbai, India",
  availability: "Based in India · Available Worldwide",
  phone: "+91 98765 43210",
  whatsapp: "919876543210", // Numeric format without '+' or spaces for wa.me links
  email: "hello@auracinema.com",
  
  // Social Profiles
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
  facebook: "https://facebook.com",
  vimeo: "https://vimeo.com",
  
  // Hero Configuration
  hero: {
    eyebrow: "VIDEOGRAPHY • CINEMATOGRAPHY • VISUAL STORYTELLING",
    headline: "Stories Worth\nRemembering.",
    subheadline: "Professional videography and cinematic storytelling for luxury weddings, iconic brands, commercial productions, and unforgettable moments.",
    primaryCtaText: "View Our Work",
    secondaryCtaText: "Enquire on WhatsApp",
    badge: "Based in India · Available Worldwide",
    // Premium cinematic background video loop
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-sky-in-a-sunset-26070-large.mp4",
    videoPoster: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2000&auto=format&fit=crop",
    // Full Showreel Video Link (for the Play Reel modal)
    showreelUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" 
  },

  // Stats / Trust Numbers
  stats: [
    { value: 150, suffix: "+", label: "Completed Projects", description: "Across 9 distinct film genres" },
    { value: 75, suffix: "+", label: "Happy Clients", description: "Couples, founders & global brands" },
    { value: 20, suffix: "+", label: "Cities Covered", description: "Domestic & international destinations" },
    { value: 8, suffix: "+", label: "Years Behind Lens", description: "Crafting distinct visual identities" }
  ],

  // Client / Partner Brands
  clients: [
    { name: "VOGUE INDIA", label: "Editorial Feature" },
    { name: "TAJ LUXURY", label: "Hospitality Film" },
    { name: "BMW MOTORRAD", label: "Brand Campaign" },
    { name: "RED BULL", label: "Event Coverage" },
    { name: "ZARA STUDIO", label: "Fashion Lookbook" },
    { name: "SONY ALPHA", label: "Creator Ambassador" }
  ]
};

// Export to window object for global availability
if (typeof window !== "undefined") {
  window.siteConfig = siteConfig;
}
