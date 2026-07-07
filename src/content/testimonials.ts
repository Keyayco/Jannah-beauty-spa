export type Testimonial = {
  id: string;
  name: string;
  quote: string;
  context: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Nadia",
    quote:
      "Everything feels intentional — from the scent and lighting to the way the treatment is paced. You leave feeling reset.",
    context: "Massage + facial",
  },
  {
    id: "t2",
    name: "Sibongile",
    quote:
      "The most calming hour I’ve had in months. The details are immaculate, and the results were instantly visible.",
    context: "Signature facial",
  },
  {
    id: "t3",
    name: "Leigh",
    quote:
      "It’s rare to find a place that feels this premium while still being warm and welcoming. I’ve made it my monthly ritual.",
    context: "Body ritual",
  },
];

