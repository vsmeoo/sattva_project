import SectionReveal from "./SectionReveal";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Initial Consultation",
    desc: "A confidential first session to understand your concerns, background, and therapeutic goals.",
  },
  {
    num: "02",
    title: "Assessment",
    desc: "Standardized tools to build a clinical picture — used only when they add genuine clarity.",
  },
  {
    num: "03",
    title: "Therapy Plan",
    desc: "A structured, personalized framework using evidence-based methods suited to your situation.",
  },
  {
    num: "04",
    title: "Ongoing Support",
    desc: "Regular sessions with progress tracking, practical tools, and plan adjustments as you grow.",
  },
];

const ApproachSection = () => (
  <section id="approach" className="py-24 md:py-32 relative grain-overlay overflow-hidden bg-background">
    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <SectionReveal>
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-accent" />
            <p className="text-accent font-medium text-sm uppercase tracking-widest">
              Our Process
            </p>
            <span className="w-8 h-[2px] bg-accent" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            How Therapy Works at Sattva
          </h2>
        </div>
      </SectionReveal>

      {/* Horizontal timeline */}
      <div className="relative">
        {/* Connector line — hidden on mobile */}
        <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-border" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {steps.map((step, i) => (
            <SectionReveal key={step.num} delay={i * 0.12}>
              <div className="relative text-center lg:text-left">
                {/* Timeline node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mx-auto lg:mx-0 mb-6 relative z-10 shadow-md"
                >
                  <span className="text-primary-foreground text-xs font-bold">{step.num}</span>
                </motion.div>
                
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
                  {step.desc}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ApproachSection;
