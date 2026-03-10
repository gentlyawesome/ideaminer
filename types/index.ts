export interface PainPoint {
  title: string;
  description: string;
  quotes: string[];
}

export interface StartupIdea {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  painPoints: string[];
  landingPage: LandingPage;
}

export interface LandingPage {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  problem: {
    title: string;
    description: string;
    painPoints: string[];
  };
  solution: {
    title: string;
    description: string;
    howItWorks: string[];
  };
  features: Feature[];
  faq: FAQ[];
  cta: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface GenerateResponse {
  niche: string;
  ideas: StartupIdea[];
  timestamp: string;
}

export interface WaitlistEntry {
  email: string;
  ideaId: string;
  ideaName: string;
  timestamp: string;
}
