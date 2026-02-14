import SectionReveal from "./SectionReveal";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "From the very first session, I felt genuinely heard. The space is comfortable, and there's absolutely no judgment. It's helped me understand myself better.",
    context: "Individual Counseling",
  },
  {
    text: "My partner and I were struggling to communicate without conflict. The structured approach gave us tools we still use daily. Grateful we found this practice.",
    context: "Marriage Counseling",
  },
  {
    text: "Sowmya is compassionate and attentive. She genuinely listens and doesn't rush through sessions. I recommend her to anyone looking for thoughtful, professional care.",
    context: "Ongoing Therapy",
  },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="py-24 md:py-32 relative overflow-hidden" style={{ background: "var(--gradient-deep)" }}>
    {/* Grain */}
    <div className="absolute inset-0 opacity-[0.04]" style={{
      backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"
    }} />
    
    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <SectionReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-accent" />
            <p className="text-accent font-medium text-sm uppercase tracking-widest">
              Client Experiences
            </p>
            <span className="w-8 h-[2px] bg-accent" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
            What Clients Say
          </h2>
        </div>
      </SectionReveal>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <SectionReveal key={i} delay={i * 0.1}>
            <div className="glass-card rounded-2xl p-8 h-full flex flex-col">
              <Quote className="w-8 h-8 text-accent/60 mb-4" />
              <p className="text-primary-foreground/80 leading-relaxed mb-8 flex-1 text-base">
                {t.text}
              </p>
              <div className="pt-4 border-t border-primary-foreground/10">
                <p className="text-sm font-medium text-primary-foreground/90">{t.context}</p>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
