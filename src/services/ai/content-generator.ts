import { businessInfoSchema, websiteContentSchema } from "@/schemas/ai";
import type { BusinessInfo, WebsiteContent } from "@/types/ai";

function buildMockWebsiteContent(info: BusinessInfo): WebsiteContent {
  const defaultServices = {
    restaurant: [
      {
        title: "Seasonal Tasting Menu",
        description:
          "Crafted daily with locally sourced ingredients and bold culinary flair.",
      },
      {
        title: "Private Dining & Events",
        description:
          "Intimate spaces and custom menus tailored for memorable gatherings.",
      },
      {
        title: "Artisanal Takeout & Catering",
        description:
          "Freshly prepared dishes packaged with care for your home or office.",
      },
    ],
    healthcare: [
      {
        title: "Comprehensive Consultations",
        description:
          "Thorough, unhurried evaluations focused on your long-term well-being.",
      },
      {
        title: "Preventive Care & Diagnostics",
        description:
          "Proactive screenings and modern diagnostics for early peace of mind.",
      },
      {
        title: "Personalized Treatment Plans",
        description:
          "Evidence-based care tailored to your unique health goals and lifestyle.",
      },
    ],
    agency: [
      {
        title: "Brand Strategy & Identity",
        description:
          "Clear positioning and visual systems that make your business unforgettable.",
      },
      {
        title: "Web Design & Engineering",
        description:
          "Fast, accessible, conversion-focused websites built for modern teams.",
      },
      {
        title: "Growth & Performance Marketing",
        description:
          "Data-driven campaigns that turn attention into measurable revenue.",
      },
    ],
  };

  const customServices =
    info.services && info.services.length > 0
      ? info.services.map((service) => ({
          title: service,
          description: `Professional ${service.toLowerCase()} tailored to your needs at ${info.businessName}.`,
        }))
      : defaultServices[info.category];

  const categoryCopy = {
    restaurant: {
      tagline: "Crafted flavors, warm hospitality",
      heroTitle: `Welcome to ${info.businessName}`,
      ctaHeading: "Reserve Your Table Today",
      ctaDescription:
        "Join us for an unforgettable dining experience or book our space for your next celebration.",
      ctaButton: "Book a Table",
      features: [
        {
          title: "Locally Sourced Ingredients",
          description: "Partnering with regional farms for peak seasonal freshness.",
        },
        {
          title: "Chef-Driven Menu",
          description: "Thoughtful dishes balancing classic technique and modern taste.",
        },
        {
          title: "Warm Atmosphere",
          description: "Designed for relaxed conversations and memorable evenings.",
        },
      ],
      testimonials: [
        {
          author: "Elena Rostova",
          role: "Food Critic",
          quote: `${info.businessName} delivers remarkable flavor and effortless hospitality in every course.`,
        },
        {
          author: "Marcus Vance",
          role: "Regular Guest",
          quote: "Our go-to spot for date nights and family celebrations. Always consistent.",
        },
      ],
    },
    healthcare: {
      tagline: "Compassionate care, modern medicine",
      heroTitle: `Trusted Care at ${info.businessName}`,
      ctaHeading: "Schedule Your Visit",
      ctaDescription:
        "Take the next step toward better health with a team that listens and cares.",
      ctaButton: "Book Appointment",
      features: [
        {
          title: "Board-Certified Specialists",
          description: "Experienced clinicians dedicated to evidence-based care.",
        },
        {
          title: "Patient-First Approach",
          description: "Clear communication, minimal wait times, and respectful support.",
        },
        {
          title: "Modern Facilities",
          description: "Equipped with up-to-date diagnostic and treatment technology.",
        },
      ],
      testimonials: [
        {
          author: "Priya Nair",
          role: "Patient",
          quote: `The team at ${info.businessName} made me feel heard from the very first visit.`,
        },
        {
          author: "David Kim",
          role: "Patient",
          quote: "Prompt, thorough, and genuinely caring professionals.",
        },
      ],
    },
    agency: {
      tagline: "Strategy, design, and measurable growth",
      heroTitle: `Build What's Next with ${info.businessName}`,
      ctaHeading: "Ready to Launch Your Next Project?",
      ctaDescription:
        "Let's collaborate to turn your vision into a high-performing digital experience.",
      ctaButton: "Start a Project",
      features: [
        {
          title: "Senior-Led Execution",
          description: "Direct collaboration with experienced strategists and engineers.",
        },
        {
          title: "Transparent Sprints",
          description: "Weekly demos, clear milestones, and zero guesswork.",
        },
        {
          title: "Built to Scale",
          description: "Clean architecture and design systems that grow with your business.",
        },
      ],
      testimonials: [
        {
          author: "Sophia Chen",
          role: "VP of Marketing",
          quote: `${info.businessName} transformed our online presence and doubled qualified leads.`,
        },
        {
          author: "Liam O'Connor",
          role: "Founder",
          quote: "Sharp thinking, fast turnaround, and a pleasure to work with.",
        },
      ],
    },
  }[info.category];

  return websiteContentSchema.parse({
    businessName: info.businessName,
    tagline: categoryCopy.tagline,
    heroTitle: categoryCopy.heroTitle,
    heroDescription: info.description,
    about: `${info.businessName} is dedicated to delivering exceptional ${info.category} experiences. ${info.description}`,
    services: customServices,
    features: categoryCopy.features,
    testimonials: categoryCopy.testimonials,
    cta: {
      heading: categoryCopy.ctaHeading,
      description: categoryCopy.ctaDescription,
      buttonText: categoryCopy.ctaButton,
    },
    contact: {
      phone: info.phone || "+1 (555) 010-2400",
      email: info.email || "hello@example.com",
      address: info.address || "120 Main Street, Suite 200",
    },
  });
}

export async function generateWebsiteContent(
  rawInfo: BusinessInfo
): Promise<WebsiteContent> {
  const info = businessInfoSchema.parse(rawInfo);

  if (typeof window !== "undefined") {
    throw new Error("generateWebsiteContent must only be called on the server.");
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return buildMockWebsiteContent(info);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.7,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "Generate structured JSON website content. Return ONLY valid JSON matching: { businessName, tagline, heroTitle, heroDescription, about, services: [{title, description}], features: [{title, description}], testimonials: [{author, role, quote}], cta: {heading, description, buttonText}, contact: {phone, email, address} }. Never output JSX, HTML, or JavaScript.",
          },
          {
            role: "user",
            content: JSON.stringify(info),
          },
        ],
      }),
    });

    if (!response.ok) {
      return buildMockWebsiteContent(info);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return buildMockWebsiteContent(info);
    }

    const parsed = JSON.parse(content);
    return websiteContentSchema.parse(parsed);
  } catch {
    return buildMockWebsiteContent(info);
  }
}
