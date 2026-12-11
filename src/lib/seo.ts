import type { SitePage } from "@/content/html";

export const seo: Record<SitePage, { title: string; description: string }> = {
  Home: {
    title: "Manastej | Corporate Mental Wellness Platform India",
    description:
      "Manastej finds workplace burnout from real work, not surveys, and gives every employee private therapy and peer support. Bridging HR tools and mental wellness.",
  },
  "For HR": {
    title: "Employee Burnout Platform for HR & CHROs | Manastej",
    description:
      "See how full every team really is, score VUCA from real work, and prove wellness ROI in rupees. Private therapy included. Built for HR, CHROs and people leaders.",
  },
  Wellness: {
    title: "Online Therapy in India | Talk to a Psychologist | Manastej",
    description:
      "Talk to a licensed psychologist online, a trained peer listener, or Asha at 2 a.m. Private help for anxiety, low mood and burnout that your employer never sees.",
  },
  Therapists: {
    title: "Join as a Therapist Online in India | Manastej Care Network",
    description:
      "Join 100+ psychologists and 200+ peer listeners in the Manastej Wellbeing Network. Flexible hours, real clients, and AI-drafted notes you check and sign.",
  },
  Team: {
    title: "About Manastej | The Team Behind the Platform",
    description:
      "Meet the engineers, AI researchers and people-analytics team building Manastej, the bridge between HR tools and corporate mental wellness in India.",
  },
  Blog: {
    title: "Manastej Blog | Workplace Burnout & Mental Wellness",
    description:
      "Writing from the Manastej team on workplace burnout, anxiety, overthinking and the gap between HR tools and human care. Plus stories from our listening campaign.",
  },
  Article: {
    title: "“I'm Just Tired”: What Those Three Words Really Mean | Manastej",
    description:
      "The story behind the #IWishSomeoneHadListened campaign, and why the hardest things people carry are rarely said out loud.",
  },
  App: {
    title: "Manastej App Features | Life Kit, Therapy & Daily Tools",
    description:
      "Every feature of the Manastej app: Life Kit for early warning and daily balance, Asha, Mann Ka Dost, Humdard, Teju's garden, and your privacy controls.",
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.manastej.com/#org",
      name: "Manastej",
      url: "https://www.manastej.com/",
      logo: "https://www.manastej.com/assets/icon-512.png",
      description:
        "Corporate mental wellness and workplace burnout platform that bridges HR tools and employee mental health.",
      email: "info@manastej.com",
      telephone: "+91-9903812807",
      foundingLocation: { "@type": "Country", name: "India" },
      sameAs: ["https://www.instagram.com/manastej_healing/"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "info@manastej.com",
          telephone: "+91-9903812807",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        { "@type": "ContactPoint", contactType: "sales", email: "founder@manastej.com", areaServed: "IN" },
        { "@type": "ContactPoint", contactType: "human resources", email: "hr@manastej.com" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.manastej.com/#website",
      url: "https://www.manastej.com/",
      name: "Manastej",
      inLanguage: "en-IN",
      publisher: { "@id": "https://www.manastej.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Manastej",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "HealthApplication",
      operatingSystem: "Web, Android, iOS",
      description:
        "Measures true workload from calendars and tasks, scores VUCA, prices overload in rupees, and gives employees private therapy and peer support.",
      publisher: { "@id": "https://www.manastej.com/#org" },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is Manastej employee monitoring?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Monitoring tools watch people to make them work more. Manastej counts the work so there is less of it on people who are already full. We never see what anyone writes or says, and managers never see why someone is busy.",
          },
        },
        {
          "@type": "Question",
          name: "Do you send surveys?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No surveys, ever. Everything comes from meeting times, task due dates and hidden work the person chooses to count.",
          },
        },
        {
          "@type": "Question",
          name: "Who sees what?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You see everything about you. Your lead sees free hours for their own team only. HR sees anonymous team totals. Nobody sees your health data, therapy or journal.",
          },
        },
        {
          "@type": "Question",
          name: "Can we start with just the wellness side?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Many companies begin with therapy and peer listening for everyone, then switch on the workload engine once the roster is connected.",
          },
        },
        {
          "@type": "Question",
          name: "What does Manastej cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A simple price per person per month. Book a demo for a quote for your headcount.",
          },
        },
      ],
    },
    {
      "@type": "BlogPosting",
      headline: "“I'm just tired.” And what those three words really mean.",
      description:
        "The story behind the #IWishSomeoneHadListened campaign, and what people often mean when they say they are just tired.",
      inLanguage: "en-IN",
      datePublished: "2026-12-05",
      dateModified: "2026-12-05",
      image: "https://www.manastej.com/assets/og-manastej.jpg",
      author: { "@id": "https://www.manastej.com/#org" },
      publisher: { "@id": "https://www.manastej.com/#org" },
      mainEntityOfPage: "https://www.manastej.com/blog#blog-art",
      keywords: "workplace burnout, emotional exhaustion, I'm just tired, listening, mental wellness India",
    },
  ],
};
