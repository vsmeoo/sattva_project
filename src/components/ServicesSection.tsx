import SectionReveal from "./SectionReveal";
import { motion } from "framer-motion";

const services = [
  {
    title: "Individual Counseling",
    desc: "One-on-one therapy addressing anxiety, depression, self-esteem, and personal transitions — grounded in evidence-based frameworks tailored to your goals.",
  },
  {
    title: "Marriage & Relationship Counseling",
    desc: "Structured support for couples navigating communication breakdowns, trust issues, conflict patterns, or major life changes together.",
  },
  {
    title: "Child Counseling",
    desc: "Age-appropriate therapeutic techniques for behavioral concerns, emotional regulation, academic stress, and social skill development.",
  },
  {
    title: "Grief Counseling",
    desc: "A safe space to process loss at your own pace — without timelines, platitudes, or pressure to 'move on' before you're ready.",
  },
  {
    title: "Psychological Assessments",
    desc: "Standardized screenings for learning disabilities, behavioral patterns, attention challenges, and cognitive functioning.",
  },
  {
    title: "Remedial Support",
    desc: "Targeted interventions for children with dyslexia, dyscalculia, dysgraphia, and attention-related learning difficulties.",
  },
  {
    title: "Online Counseling",
    desc: "Secure video sessions with the same clinical structure as in-person visits — for clients outside Hyderabad or preferring remote therapy.",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-24 md:py-32 relative overflow-hidden" style={{ background: "var(--gradient-deep)" }}>
    <div className="absolute inset-0 opacity-[0.04]" style={{
      backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"
    }} />

    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <div className="md:flex items-start gap-12 lg:gap-16">
        {/* Left Column: Vertical Label (Desktop only) */}
        <div className="hidden md:block pt-4 sticky top-32">
          <SectionReveal>
            <span className="text-primary-foreground/20 font-heading text-7xl font-bold leading-none tracking-tight block" style={{ writingMode: 'vertical-lr' }}>
              Services
            </span>
          </SectionReveal>
        </div>

        {/* Right Column: Content */}
        <div className="flex-1 w-full min-w-0">
          <SectionReveal>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-accent" />
                <p className="text-accent font-medium text-sm uppercase tracking-widest">
                  What We Offer
                </p>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground max-w-3xl">
                Therapy Designed for Your Situation
              </h2>
            </div>
          </SectionReveal>

          <div className="space-y-1">
            {services.map((s, i) => (
              <SectionReveal key={s.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.25 }}
                  className="group relative py-6 px-6 md:px-8 rounded-xl transition-colors hover:bg-primary-foreground/[0.05] service-hover-line cursor-default"
                >
                  <div className="grid md:grid-cols-12 gap-4 items-baseline">
                    <span className="md:col-span-1 text-accent/60 font-heading text-sm font-semibold">
                      0{i + 1}
                    </span>
                    <h3 className="md:col-span-4 font-heading text-xl font-semibold text-primary-foreground group-hover:text-accent transition-colors">
                      {s.title}
                    </h3>
                    <p className="md:col-span-7 text-primary-foreground/60 text-sm leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ServicesSection;
