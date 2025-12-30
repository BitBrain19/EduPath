export interface HeroData {
  title: string;
  description: string;
}

export const countriesHeroData: HeroData = {
  title: "Study Destinations",
  description: "Explore top study destinations around the world",
};

export interface CountryDetails {
  universities: string;
  cost: string;
  language: string;
  visa: string;
}

export interface Country {
  id: string;
  name: string;
  flag: string;
  image: string;
  description: string;
  details: CountryDetails;
  highlights: string[];
}

export const countries: Country[] = [
  {
    id: "australia",
    name: "Australia",
    flag: "https://flagcdn.com/w320/au.png",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description:
      "World-class universities and stunning landscapes await you in Australia.",
    details: {
      universities: "43 universities",
      cost: "AUD $20,000 - $45,000/year",
      language: "English",
      visa: "Student Visa (Subclass 500)",
    },
    highlights: [
      "High-quality education system",
      "Post-study work opportunities",
      "Beautiful natural landscapes",
      "Multicultural society",
    ],
  },
  {
    id: "usa",
    name: "USA",
    flag: "https://flagcdn.com/w320/us.png",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    description:
      "Top-ranked institutions and diverse opportunities in the United States.",
    details: {
      universities: "4000+ universities",
      cost: "USD $20,000 - $60,000/year",
      language: "English",
      visa: "F-1 Student Visa",
    },
    highlights: [
      "World's best universities",
      "Research opportunities",
      "Diverse culture",
      "Career prospects",
    ],
  },
  {
    id: "uk",
    name: "United Kingdom",
    flag: "https://flagcdn.com/w320/gb.png",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    description: "Rich academic heritage and cultural excellence in the UK.",
    details: {
      universities: "130+ universities",
      cost: "GBP £10,000 - £38,000/year",
      language: "English",
      visa: "Student Visa (Tier 4)",
    },
    highlights: [
      "Prestigious universities",
      "Shorter degree programs",
      "Rich history and culture",
      "Global recognition",
    ],
  },
  {
    id: "canada",
    name: "Canada",
    flag: "https://flagcdn.com/w320/ca.png",
    image:
      "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=800&q=80",
    description: "High-quality education and welcoming environment in Canada.",
    details: {
      universities: "96 universities",
      cost: "CAD $15,000 - $35,000/year",
      language: "English/French",
      visa: "Study Permit",
    },
    highlights: [
      "Affordable education",
      "Post-graduation work permit",
      "Safe and welcoming",
      "High quality of life",
    ],
  },
  {
    id: "japan",
    name: "Japan",
    flag: "https://flagcdn.com/w320/jp.png",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    description: "Innovation, technology, and unique culture in Japan.",
    details: {
      universities: "780+ universities",
      cost: "JPY ¥500,000 - ¥1,500,000/year",
      language: "Japanese/English",
      visa: "Student Visa",
    },
    highlights: [
      "Cutting-edge technology",
      "Unique culture",
      "Scholarship opportunities",
      "Strong economy",
    ],
  },
];
