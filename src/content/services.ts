export type ServiceCategory = "Facial" | "Massage" | "Body" | "Beauty";

export type Service = {
  id: string;
  title: string;
  category: ServiceCategory;
  duration: string;
  priceNote: string;
  description: string;
  benefits: string[];
};

export const serviceCategories: ServiceCategory[] = [
  "Facial",
  "Massage",
  "Body",
  "Beauty",
];

export const services: Service[] = [
  {
    id: "signature-glow-facial",
    title: "Signature Glow Facial",
    category: "Facial",
    duration: "60–75 min",
    priceNote: "Pricing on request",
    description:
      "A refining facial ritual focused on texture, tone, and luminosity. Cleanse, gentle exfoliation, targeted massage, and a calming finish.",
    benefits: [
      "Radiance + even tone",
      "Hydrated, plumped skin",
      "Relaxed facial tension",
    ],
  },
  {
    id: "deep-renewal-facial",
    title: "Deep Renewal Facial",
    category: "Facial",
    duration: "75–90 min",
    priceNote: "Pricing on request",
    description:
      "A deeper treatment designed for congestion and dullness, combining exfoliation, mask therapy, and a restorative massage sequence.",
    benefits: ["Smoother texture", "Clearer pores", "Soft, balanced finish"],
  },
  {
    id: "bryanston-balance-massage",
    title: "Bryanston Balance Massage",
    category: "Massage",
    duration: "60 min",
    priceNote: "Pricing on request",
    description:
      "A tailored full-body massage to release stress while keeping a luxurious, unhurried pace. Pressure is adjusted to your preference.",
    benefits: ["Stress relief", "Muscle ease", "Improved circulation"],
  },
  {
    id: "deep-tissue-massage",
    title: "Deep Tissue Recovery",
    category: "Massage",
    duration: "60–75 min",
    priceNote: "Pricing on request",
    description:
      "Targeted work for tight shoulders, back, and hips. Slow, deliberate techniques to address deeper tension.",
    benefits: ["Tension release", "Improved mobility", "Posture support"],
  },
  {
    id: "body-polish",
    title: "Silk Body Polish",
    category: "Body",
    duration: "45–60 min",
    priceNote: "Pricing on request",
    description:
      "A full-body exfoliation ritual followed by a nourishing finish to leave skin exceptionally smooth and softly scented.",
    benefits: ["Satin-soft skin", "Refined texture", "Glow + comfort"],
  },
  {
    id: "wrap-ritual",
    title: "Restorative Wrap Ritual",
    category: "Body",
    duration: "75–90 min",
    priceNote: "Pricing on request",
    description:
      "Warmth, hydration, and deep relaxation. A body wrap experience designed to calm the nervous system and restore softness.",
    benefits: ["Deep hydration", "Relaxation", "Comfort + ease"],
  },
  {
    id: "hands-feet-ritual",
    title: "Hands & Feet Ritual",
    category: "Beauty",
    duration: "45–60 min",
    priceNote: "Pricing on request",
    description:
      "An elevated grooming experience with careful prep, massage, and a polished finish for hands and feet.",
    benefits: ["Refined finish", "Softened cuticles", "Relaxed hands/feet"],
  },
  {
    id: "brow-lash-finish",
    title: "Brow & Lash Finish",
    category: "Beauty",
    duration: "30–45 min",
    priceNote: "Pricing on request",
    description:
      "Subtle, precise shaping and defining to enhance your natural features.",
    benefits: ["Clean definition", "Balanced shape", "Effortless look"],
  },
];

