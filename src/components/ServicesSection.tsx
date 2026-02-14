import SectionReveal from "./SectionReveal";
import { motion } from "framer-motion";
import { Heart, Users, Baby, CloudRain, ClipboardCheck, BookOpen, Monitor } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Individual Counseling",
    desc: "One-on-one sessions addressing anxiety, depression, stress, self-esteem, and personal growth in a confidential setting.",
  },
  {
    icon: Users,
    title: "Marriage & Relationship Counseling",
    desc: "Structured support for couples working through communication challenges, conflict, trust issues, or life transitions.",
  },
  {
    icon: Baby,
    title: "Child Counseling",
    desc: "Age-appropriate therapeutic approaches for behavioral concerns, emotional regulation, academic stress, and social difficulties.",
  },
  {
    icon: CloudRain,
    title: "Grief Counseling",
    desc: "Compassionate guidance through loss and bereavement, helping you process emotions at your own pace.",
  },
  {
    icon: ClipboardCheck,
    title: "Psychological Assessments",
    desc: "Comprehensive screenings and assessments for learning difficulties, behavioral concerns, and cognitive evaluation.",
  },
  {
    icon: BookOpen,
    title: "Remedial Support",
    desc: "Targeted interventions for children with learning difficulties including dyslexia, dyscalculia, and attention challenges.",
  },
  {
    icon: Monitor,
    title: "Online Counseling",
    desc: "Secure, convenient video sessions for clients who prefer therapy from home or are located outside Hyderabad.",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-20 md:py-28 bg-secondary/40">
    <div className="container mx-auto px-4 md:px-8">
      <SectionReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">
            What We Offer
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Services
          </h2>
        </div>
      </SectionReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <SectionReveal key={s.title} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md border border-border/60 transition-shadow h-full"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                {s.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
