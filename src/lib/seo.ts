export const seo = {
  home: {
    title: "Manastej | Corporate Mental Wellness Platform India",
    description:
      "Manastej finds workplace burnout from real work, not surveys, and gives every employee private therapy and peer support. Bridging HR tools and mental wellness.",
  },
} as const;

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
  ],
};
