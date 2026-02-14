import SectionReveal from "./SectionReveal";
import { Star } from "lucide-react";

const testimonials = [
  {
    text: "From the very first session, I felt genuinely heard. The space is comfortable, and there's absolutely no judgment. It's helped me understand myself better.",
    name: "Client",
    context: "Individual Counseling",
  },
  {
    text: "My partner and I were struggling to communicate without conflict. The structured approach gave us tools we still use daily. Grateful we found this practice.",
    name: "Client",
    context: "Marriage Counseling",
  },
  {
    text: "Sowmya is compassionate and attentive. She genuinely listens and doesn't rush through sessions. I recommend her to anyone looking for thoughtful, professional care.",
    name: "Client",
    context: "Ongoing Therapy",
  },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="py-20 md:py-28 bg-secondary/40">
    <div className="container mx-auto px-4 md:px-8">
      <SectionReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">
            Client Experiences
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            What Clients Say
          </h2>
        </div>
      </SectionReveal>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <SectionReveal key={i} delay={i * 0.1}>
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border/60 h-full flex flex-col">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-6 flex-1 italic">
                "{t.text}"
              </p>
              <div>
                <p className="text-sm font-medium text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.context}</p>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
