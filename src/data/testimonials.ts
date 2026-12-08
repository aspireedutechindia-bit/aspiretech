/**
 * Student testimonials (real, from the original website).
 * To add one, copy an object and edit it. Keep quotes genuine and with the student's consent.
 */
export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Karan Desai",
    role: "SAT Candidate",
    quote:
      "What sets Aspire apart is their passion for teaching. The sessions are interactive, the mentors are experienced and the results are amazing. I highly recommend them to anyone aiming for top scores.",
  },
  {
    name: "Anjali Sharma",
    role: "NEET PG Aspirant",
    quote:
      "From personalised attention to practical study plans, Aspire EduTech made the test prep journey enjoyable and effective. Their methods work, and the results speak for themselves!",
  },
];
