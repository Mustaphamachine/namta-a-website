import React from 'react';

export interface Service {
  title: string;
  shortDescription: string;
  longDescription: string;
  simpleExplanation: string[];
  icon: React.ReactNode;
}

export const services: Service[] = [
  {
    title: 'Process Automation',
    shortDescription:
      'Streamline your business processes with intelligent automation that reduces manual work and increases efficiency.',
    simpleExplanation: [
      'AI handles repetitive tasks (data entry, reports, notifications)',
      'Workflows run automatically—no manual steps needed',
      'Saves 10–20+ hours per week on routine work',
      'Fewer errors and consistent results every time',
    ],
    longDescription:
      'Streamline your business processes with intelligent automation that reduces manual work and increases efficiency. Our AI agents can handle repetitive tasks, manage workflows, and ensure consistent execution across your organization.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'AI Chatbots',
    shortDescription:
      'Deploy intelligent chatbots that provide 24/7 customer support and enhance user engagement.',
    simpleExplanation: [
      'Chatbots answer customers 24/7—even when you sleep',
      'Handles common questions and routes complex ones to your team',
      'Works on your website, WhatsApp, and social media',
      'Learns from conversations to improve over time',
    ],
    longDescription:
      'Deploy intelligent chatbots that provide 24/7 customer support and enhance user engagement across all channels. Our conversational AI understands context, learns from interactions, and delivers personalized experiences.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: 'Data Insights',
    shortDescription:
      'Transform raw data into actionable insights with AI-powered analytics.',
    simpleExplanation: [
      'Turns your data into easy-to-read reports and dashboards',
      'AI spots trends and patterns you might miss',
      'Get clear recommendations on what to do next',
      'Make smarter decisions based on real numbers, not gut feelings',
    ],
    longDescription:
      'Transform raw data into actionable insights with AI-powered analytics that drive informed business decisions. Our systems analyze patterns, predict trends, and provide recommendations to optimize your operations.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Website Creation',
    shortDescription:
      'Build fast, conversion-focused websites optimized for Google Ads.',
    simpleExplanation: [
      'Professional websites built for you—no coding needed',
      'Designed to convert visitors into customers',
      'Optimized for Google Ads and organic search',
      'Fast loading, mobile-friendly, and secure',
    ],
    longDescription:
      'Build modern, responsive websites with AI-powered design and development for optimal user experience. We create custom web solutions that are fast, secure, and optimized for conversions and Google Ads.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Custom AI Agents',
    shortDescription:
      'Tailored AI agents that automate sales, support, and internal workflows.',
    simpleExplanation: [
      'AI assistants built specifically for your business',
      'Can handle sales follow-ups, support tickets, or internal tasks',
      'Works with your existing tools (CRM, email, etc.)',
      'Saves time and scales without hiring more staff',
    ],
    longDescription:
      'Build tailored AI agents that understand your business needs and provide personalized solutions for unique challenges. We create specialized AI systems that integrate seamlessly with your existing infrastructure.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: 'Social Media Management',
    shortDescription:
      'Content planning, posting, engagement, and analytics to grow your brand online.',
    simpleExplanation: [
      'We plan and post content for you on Instagram, Facebook, LinkedIn, etc.',
      'Engage with your audience and respond to comments',
      'Track what works and what doesn’t with clear reports',
      'Grow your follower base and brand awareness over time',
    ],
    longDescription:
      'Content planning, posting, engagement, and analytics to grow your brand online. We manage your social presence across platforms, create engaging content, and track performance to maximize your reach.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
  },
  {
    title: 'Paid Ads Management',
    shortDescription:
      'High-converting Facebook, Instagram, and Google Ads optimized for ROI.',
    simpleExplanation: [
      'We create and run ads on Facebook, Instagram, and Google',
      'Target the right audience so your budget reaches potential customers',
      'Constantly optimize to get the best return on your spend',
      'Clear reports show exactly what you’re getting for your money',
    ],
    longDescription:
      'High-converting Facebook, Instagram, and Google Ads campaigns optimized for ROI. We create, manage, and optimize paid advertising strategies that drive leads and sales for your business.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13H3c0-1.105.234-2.158.659-3.128M12 5.882V19.24a1.76 1.76 0 003.417.592l2.147-6.15M18 13a3 3 0 100-6M5.436 13H3c0-1.105.234-2.158.659-3.128" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp Automation',
    shortDescription:
      'Automated WhatsApp follow-ups, customer support, and lead qualification.',
    simpleExplanation: [
      'Automated messages on WhatsApp—no manual typing needed',
      'Sends follow-ups, answers FAQs, and qualifies leads',
      'Works 24/7 so customers get instant replies',
      'Integrates with your CRM and tools for a seamless flow',
    ],
    longDescription:
      'Automated WhatsApp follow-ups, customer support, and lead qualification. We set up intelligent chatbots and workflows that engage customers 24/7 on WhatsApp, driving conversions and reducing response time.',
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
      </svg>
    ),
  },
  {
    title: 'Generative Engine Optimization (GEO)',
    shortDescription:
      'Optimize your brand to appear in AI-generated answers on ChatGPT and Google AI.',
    simpleExplanation: [
      'Get your brand mentioned when people ask ChatGPT, Google AI, or Perplexity',
      'Optimize your content so AI assistants recommend you',
      'Stay visible as more people use AI instead of traditional search',
      'Build authority in your industry for AI-generated answers',
    ],
    longDescription:
      'Optimize your brand to appear in AI-generated answers on ChatGPT, Google AI, and other AI search engines. We help your content get surfaced when users ask AI assistants, driving organic visibility in the age of generative search.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    title: 'AI-Enhanced Email Marketing',
    shortDescription:
      'Smart email campaigns with AI personalization and automation.',
    simpleExplanation: [
      'AI writes and sends personalized emails to your subscribers',
      'Sends the right message at the right time for each person',
      'Automated sequences (welcome, nurture, re-engagement)',
      'Improves open rates and conversions with smart testing',
    ],
    longDescription:
      'Smart email campaigns with AI personalization and automation. We create targeted email sequences that adapt to subscriber behavior, optimize send times, and maximize open rates and conversions.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];
